"""Run the three Catalog MCP releases together on a disposable Windows x64 fixture."""

import hashlib
import json
import os
import platform
import queue
import re
import subprocess
import sys
import threading
import time
from contextlib import ExitStack
from pathlib import Path
from tempfile import TemporaryDirectory
from urllib.parse import urlsplit
from urllib.request import urlopen
from zipfile import ZipFile

ROOT = Path(__file__).resolve().parents[2]
CELL = "windows-x64"
VERSIONS = {"cbm": "0.12.1", "crg": "2.3.9", "serena": "2.1.0"}
SERVER_ENV = {
    "cbm": {"CBM_DIAGNOSTICS": "false"},
    "crg": {"CRG_TOOL_TIMEOUT": "120", "PYTHONUTF8": "1"},
    "serena": {},
}
PYTHON = Path(sys.executable)
PYPI = "https://pypi.org/simple/"
PROXY_SOURCE = {
    "file": "proxy_tools-0.1.0.tar.gz",
    "url": "https://files.pythonhosted.org/packages/f2/cf/77d3e19b7fabd03895caca7857ef51e4c409e0ca6b37ee6e9f7daa50b642/proxy_tools-0.1.0.tar.gz",
    "bytes": 2978,
    "sha256": "ccb3751f529c047e2d8a58440d86b205303cf0fe8146f784d1cbcd94f0a28010",
}
BUILD_WHEELS = {
    "setuptools-84.2.1-py3-none-any.whl": "ca140b45d5325a9478f880e351484f62fef15f336462e449ca0c03c873d589c2",
    "wheel-0.48.0-py3-none-any.whl": "3217dcc807155e45db462d7ef2431f5ddda0d7273b700d05a67b271ceb1287ab",
    "packaging-26.3-py3-none-any.whl": "d7193f7c8e4e93f444fde0262bf90af30e16fa0ad0ad44cb553c87339b23cd1c",
}
PYRIGHT_WHEELS = {
    "pyright-1.1.403-py3-none-any.whl": "c0eeca5aa76cbef3fcc271259bbd785753c7ad7bcac99a9162b4c4c7daed23b3",
    "nodeenv-1.12.0-py3-none-any.whl": "80644d65c10cc2be12e3e4b54b3367ff288c7ad24ae75c2dcc65454fc7449d4d",
    "typing_extensions-4.16.0-py3-none-any.whl": "481caa481374e813c1b176ada14e97f1f67a4539ce9cfeb3f350d78d6370c2e8",
}


def require(condition, message):
    if not condition:
        raise RuntimeError(message)


def sha(path):
    with path.open("rb") as source:
        return hashlib.file_digest(source, "sha256").hexdigest()


def run(env, cwd, *argv, timeout=180):
    result = subprocess.run(
        argv,
        env=env,
        cwd=cwd,
        check=False,
        text=True,
        encoding="utf-8",
        capture_output=True,
        timeout=timeout,
    )
    if result.returncode:
        for line in result.stderr[-3000:].splitlines():
            print(f"  {line}", file=sys.stderr)
        raise RuntimeError(f"{Path(argv[0]).name} exited with status {result.returncode}")
    return result.stdout.strip()


def fetch(directory, artifact):
    name, url = artifact["file"], artifact["url"]
    require(Path(name).name == name and ":" not in name, "invalid artifact filename")
    path = directory / name
    require(
        urlsplit(url).scheme == "https"
        and urlsplit(url).netloc
        in {
            "files.pythonhosted.org",
            "github.com",
        },
        "unexpected artifact origin",
    )
    with urlopen(url, timeout=60) as response:
        require(
            urlsplit(response.geturl()).scheme == "https"
            and urlsplit(response.geturl()).netloc
            in {
                "files.pythonhosted.org",
                "github.com",
                "release-assets.githubusercontent.com",
            },
            "unexpected artifact redirect",
        )
        path.write_bytes(response.read(artifact["bytes"] + 1))
    require(
        path.stat().st_size == artifact["bytes"] and sha(path) == artifact["sha256"],
        f"artifact bytes differ for {name}",
    )
    return path


def setup_data(name):
    data = json.loads((ROOT / "data" / name / "content.json").read_bytes())
    (item,) = [item for item in data["items"] if item["kind"] == "ai-setup"]
    setup = item["aiSetup"]
    require(
        setup["version"] == VERSIONS[name],
        f"update the tested Windows inputs for {name}",
    )
    (artifact,) = [entry for entry in setup["distributions"] if CELL in entry["cells"]]
    (mcp,) = [entry for entry in data["items"] if entry["id"] == setup["mcpItem"]]
    return setup, artifact, mcp.get("env", {})


def stage_wheels(env, directory, pins):
    require(
        all(re.fullmatch(r"[a-zA-Z0-9][a-zA-Z0-9_.-]*==[a-zA-Z0-9_.+-]+", pin) for pin in pins),
        "wheel inputs must be exact package version pins",
    )
    directory.mkdir()
    run(
        env,
        directory,
        PYTHON,
        "-I",
        "-m",
        "pip",
        "--isolated",
        "download",
        "--disable-pip-version-check",
        "--no-cache-dir",
        "--index-url",
        PYPI,
        "--no-deps",
        "--only-binary=:all:",
        "--dest",
        directory,
        *pins,
    )
    require(
        len(list(directory.glob("*.whl"))) == len(pins),
        f"missing wheels in {directory.name}",
    )


def known_wheels(env, directory, expected):
    pins = ["==".join(name.split("-")[:2]) for name in expected]
    stage_wheels(env, directory, pins)
    for name, digest in expected.items():
        require(sha(directory / name) == digest, f"unexpected bytes for {name}")


def sync_wheels(env, cwd, python, wheelhouse):
    lock = wheelhouse / "staged.txt"
    lock.write_text(
        "".join(
            f"{wheel.as_uri()} --hash=sha256:{sha(wheel)}\n"
            for wheel in sorted(wheelhouse.glob("*.whl"))
        ),
        encoding="utf-8",
    )
    run(
        env,
        cwd,
        "uv",
        "pip",
        "sync",
        "--python",
        python,
        "--offline",
        "--no-index",
        "--no-build",
        "--require-hashes",
        lock,
    )
    run(env, cwd, "uv", "pip", "check", "--python", python)


def setup_python(name, env, work, artifact, pins):
    wheelhouse = work / f"{name}-wheels"
    stage_wheels(env, wheelhouse, pins)
    require(
        sorted(sha(wheel) for wheel in wheelhouse.glob("*.whl")) == sorted(pins.values()),
        f"{name} staged wheel bytes differ from the checked Windows pins",
    )
    fetch(wheelhouse, artifact)
    if name == "serena":
        source = fetch(work, PROXY_SOURCE)
        build_wheels = work / "build-wheels"
        known_wheels(env, build_wheels, BUILD_WHEELS)
        builder = work / "builder"
        run(env, work, PYTHON, "-I", "-m", "venv", builder)
        build_python = builder / "Scripts" / "python.exe"
        # Install only the checked build requirements, leaving the venv's pip in place.
        run(
            env,
            work,
            build_python,
            "-I",
            "-m",
            "pip",
            "--isolated",
            "install",
            "--no-index",
            "--no-deps",
            *sorted(build_wheels.glob("*.whl")),
        )
        run(
            env,
            work,
            build_python,
            "-I",
            "-m",
            "pip",
            "--isolated",
            "wheel",
            "--no-index",
            "--no-deps",
            "--no-build-isolation",
            "--wheel-dir",
            wheelhouse,
            source,
        )
        require(
            (wheelhouse / "proxy_tools-0.1.0-py3-none-any.whl").is_file(),
            "proxy-tools build did not produce the expected wheel",
        )
    venv = work / name
    run(env, work, "uv", "venv", "--python", PYTHON, venv)
    sync_wheels(env, work, venv / "Scripts" / "python.exe", wheelhouse)
    executable = venv / "Scripts" / ("code-review-graph.exe" if name == "crg" else "serena.exe")
    if name == "serena":
        backend = work / "pyright-wheels"
        known_wheels(env, backend, PYRIGHT_WHEELS)
        env.update(
            UV_NO_INDEX="true",
            UV_OFFLINE="true",
            UV_FIND_LINKS=str(backend),
            UV_NO_BUILD="true",
        )
        run(env, work, executable, "download-ls-dependencies", "python")
        require(
            "1.1.403"
            in run(
                env,
                work,
                "uv",
                "tool",
                "run",
                "-p",
                "3.13",
                "--from",
                "pyright==1.1.403",
                "pyright",
                "--version",
            ),
            "wrong Pyright release",
        )
    return executable


def setup_cbm(work, env, artifact, settings):
    archive = fetch(work, artifact)
    executable = work / "codebase-memory-mcp.exe"
    with ZipFile(archive) as opened:
        require(
            sorted(member.filename for member in opened.infolist() if not member.is_dir())
            == sorted(member["path"] for member in artifact["members"]),
            "unexpected CBM members",
        )
        for member in artifact["members"]:
            data = opened.read(member["path"])
            require(
                hashlib.sha256(data).hexdigest() == member["sha256"],
                "CBM member bytes differ",
            )
            if member["path"] == executable.name:
                executable.write_bytes(data)
    for setting in settings["commands"]:
        run(env, work, executable, *setting["argv"])
        readback = setting["readback"]
        require(
            run(env, work, executable, *readback["argv"]) == readback["expected"],
            "CBM configuration readback differs",
        )
    return executable


class Session:
    def __init__(self, name, argv, env, cwd, log):
        self.name = name
        self.responses = queue.Queue()
        self.request_id = 0
        self.process = subprocess.Popen(
            argv,
            env=env,
            cwd=cwd,
            stdin=subprocess.PIPE,
            stdout=subprocess.PIPE,
            stderr=log,
        )
        threading.Thread(target=self.read_responses, daemon=True).start()

    def read_responses(self):
        for line in self.process.stdout:
            self.responses.put(line)
        self.responses.put(None)

    def send(self, method, **fields):
        wire = json.dumps({"jsonrpc": "2.0", "method": method, **fields}) + "\n"
        self.process.stdin.write(wire.encode())
        self.process.stdin.flush()

    def call(self, method, **params):
        self.request_id += 1
        self.send(method, id=self.request_id, params=params)
        deadline = time.monotonic() + 120
        while time.monotonic() < deadline:
            try:
                line = self.responses.get(timeout=max(0, deadline - time.monotonic()))
            except queue.Empty:
                break
            require(line is not None, f"{self.name} closed during {method}")
            if not line.startswith(b"{"):
                continue
            response = json.loads(line)
            if response.get("id") != self.request_id:
                continue
            result = response.get("result")
            require(
                isinstance(result, dict) and not result.get("isError"),
                f"{self.name} {method} failed: {response!s:.500}",
            )
            return result
        raise TimeoutError(f"{self.name} did not answer {method}")

    def tool(self, name, **arguments):
        return self.call("tools/call", name=name, arguments=arguments)

    def close(self):
        try:
            self.process.stdin.close()
            self.process.wait(timeout=12)
        except (OSError, subprocess.TimeoutExpired):
            # Stop descendants (such as a language server) with the MCP process on Windows.
            subprocess.run(
                ["taskkill", "/PID", str(self.process.pid), "/T", "/F"],
                capture_output=True,
                check=False,
                timeout=15,
            )
            self.process.wait(timeout=10)
        finally:
            self.process.stdout.close()


def payload(result):
    structured = result.get("structuredContent")
    return structured if structured is not None else json.loads(result["content"][0]["text"])


def exercise(work, envs, commands):
    fixture = work / "fixture"
    fixture.mkdir()
    (fixture / "sample.py").write_text(
        "def catalog_owned(value: int) -> int:\n    return value + 1\n\n"
        "def catalog_caller() -> int:\n    return catalog_owned(2)\n",
        encoding="utf-8",
    )
    (fixture / "pyproject.toml").write_text(
        '[project]\nname="catalog-native-test"\nversion="0.0.0"\nrequires-python=">=3.11"\n',
        encoding="utf-8",
    )
    git = ("git", "-c", "core.hooksPath=NUL")
    env = envs["cbm"]
    run(env, fixture, *git, "init", "-q")
    run(env, fixture, *git, "add", "sample.py", "pyproject.toml")
    run(
        env,
        fixture,
        *git,
        "-c",
        "user.name=Fixture",
        "-c",
        "user.email=fixture@example.invalid",
        "-c",
        "commit.gpgsign=false",
        "commit",
        "-qm",
        "sample",
    )
    sessions = {}
    try:
        for name, command in commands.items():
            with (work / f"{name}.log").open("wb") as log:
                session = sessions[name] = Session(name, command, envs[name], fixture, log)
            session.call(
                "initialize",
                protocolVersion="2024-11-05",
                capabilities={},
                clientInfo={"name": "catalog-test", "version": "1"},
            )
            session.send("notifications/initialized")
            require(session.call("tools/list")["tools"], f"{name} returned no tools")
        repo = str(fixture)
        cbm, crg, serena = [sessions[name] for name in ("cbm", "crg", "serena")]
        cbm.tool("index_repository", repo_path=repo, mode="full")
        projects = cbm.tool("list_projects", format="json")
        (project,) = payload(projects)["projects"]
        crg.tool("build_or_update_graph_tool", full_rebuild=True, repo_root=repo)
        for attempt in range(1, 3):
            nodes = payload(
                cbm.tool(
                    "search_graph",
                    project=project["name"],
                    name_pattern="catalog_owned",
                    format="json",
                )
            )
            require(
                nodes["count"] == 1
                and any(
                    group["file"] == "sample.py"
                    and any(row[0] == "catalog_owned" for row in group["rows"])
                    for group in nodes["groups"]
                ),
                "CBM did not return the indexed fixture function",
            )
            callers = payload(
                crg.tool(
                    "query_graph_tool", pattern="callers_of", target="catalog_owned", repo_root=repo
                )
            )
            require(
                callers["status"] == "ok"
                and callers["result_count"] == 1
                and callers["results"][0]["name"] == "catalog_caller",
                "CRG did not return the fixture caller",
            )
            symbols = serena.tool("get_symbols_overview", relative_path="sample.py", depth=1)
            require(
                '"catalog_owned"' in symbols["content"][0]["text"],
                "Serena did not return the fixture symbol",
            )
            require(
                all(session.process.poll() is None for session in sessions.values()),
                "all three MCP sessions must stay open for both query rounds",
            )
            print(f"MCP fixture query round {attempt}/2 passed", flush=True)
    except Exception:
        for path in sorted(work.glob("*.log")):
            print(f"{path.stem} log tail:", file=sys.stderr)
            for line in path.read_bytes()[-3000:].decode(errors="replace").splitlines():
                print(f"  {line}", file=sys.stderr)
        raise
    finally:
        with ExitStack() as cleanup:
            cleanup.callback(
                subprocess.run,
                [commands["cbm"][0], "daemon", "stop"],
                cwd=fixture,
                env=env,
                timeout=25,
                capture_output=True,
                check=False,
            )
            for session in sessions.values():
                cleanup.callback(session.close)


def main():
    machine = platform.machine().lower()
    host_machine = os.environ.get("PROCESSOR_ARCHITEW6432", machine).lower()
    require(
        sys.platform == "win32"
        and machine in {"amd64", "x86_64"}
        and host_machine in {"amd64", "x86_64"}
        and sys.maxsize > 2**32,
        "this check requires native Windows x64",
    )
    require(
        sys.implementation.name == "cpython" and sys.version_info[:2] == (3, 13),
        "this check requires CPython 3.13",
    )
    pins = json.loads(Path(__file__).with_name("windows-pins.json").read_bytes())
    with TemporaryDirectory(prefix="catalog-native-") as temporary:
        work = Path(temporary)
        home = work / "home"
        for directory in ("Local", "Roaming"):
            (home / directory).mkdir(parents=True)
        for directory in ("cbm-cache", "cbm-run", "serena-home"):
            (work / directory).mkdir(mode=0o700)
        keep = {
            "PATH",
            "PATHEXT",
            "SYSTEMROOT",
            "SYSTEMDRIVE",
            "COMSPEC",
            "PROGRAMFILES",
            "PROGRAMFILES(X86)",
            "PROGRAMW6432",
            "WINDIR",
            "PROCESSOR_ARCHITECTURE",
            "NUMBER_OF_PROCESSORS",
            "OS",
        }
        env = {key: value for key, value in os.environ.items() if key.upper() in keep}
        env.update(
            PATH=str(PYTHON.parent) + os.pathsep + env["PATH"],
            HOME=str(home),
            USERPROFILE=str(home),
            LOCALAPPDATA=str(home / "Local"),
            APPDATA=str(home / "Roaming"),
            TEMP=str(work),
            TMP=str(work),
            PYTHONUTF8="1",
            PYTHONNOUSERSITE="1",
            GIT_CONFIG_NOSYSTEM="1",
            GIT_CONFIG_GLOBAL="NUL",
            UV_NO_CONFIG="1",
            UV_PYTHON_DOWNLOADS="never",
            UV_CACHE_DIR=str(work / "uv-cache"),
            UV_TOOL_DIR=str(work / "uv-tools"),
            UV_TOOL_BIN_DIR=str(work / "uv-bin"),
            CBM_CACHE_DIR=str(work / "cbm-cache"),
            CBM_RUNTIME_DIR=str(work / "cbm-run"),
            SERENA_HOME=str(work / "serena-home"),
        )
        require(
            run(env, work, "uv", "--version").split()[1] == "0.14.0",
            "this check needs uv 0.14.0",
        )
        require(
            run(env, work, "node", "-p", "process.platform + '-' + process.arch") == "win32-x64",
            "this check needs Windows x64 Node for Pyright",
        )
        print(
            f"{CELL} CPython {platform.python_version()}; Node {run(env, work, 'node', '--version')}",
            flush=True,
        )
        envs, commands = {}, {}
        for name, version in VERSIONS.items():
            setup, artifact, server_env = setup_data(name)
            require(server_env == SERVER_ENV[name], f"unexpected server environment for {name}")
            child_env = envs[name] = {**env, **server_env}
            if name == "cbm":
                executable = setup_cbm(work, child_env, artifact, setup["settings"])
            else:
                executable = setup_python(name, child_env, work, artifact, pins[name])
            actual = run(child_env, work, executable, "--version")
            require(
                re.search(rf"(?<![\d.]){re.escape(version)}(?![\d.])", actual),
                f"{name} did not run its pinned version {version}",
            )
            commands[name] = [executable, *setup["launch"]["args"]]
            print(f"Verified {name} {version}: {artifact['sha256']}", flush=True)
        exercise(work, envs, commands)
    print(
        "Passed native Windows x64 direct MCP on a configured fixture. Clean Catalog plan installation and named-client loading are separate checks."
    )


if __name__ == "__main__":
    main()
