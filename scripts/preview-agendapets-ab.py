"""Serve the isolated AgendaPets experiment and an anonymous local event store."""

import argparse
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from io import BytesIO
import json
from pathlib import Path
import re
import sqlite3
import subprocess
import tarfile
from urllib.parse import urlsplit


ROOT = Path(__file__).resolve().parents[1]
CLIENT = ROOT / "apps" / "client"
CONTROL = CLIENT / "experimento" / "control"
COMMIT = "1cc3b0accbc094a9cb2c3dd365e1d29af7f6a18f"
PREFIX = "/__agendapets_ab/"


def prepare_control():
    marker = CONTROL / ".revision"
    if marker.exists() and marker.read_text().strip() == COMMIT:
        return
    content = subprocess.check_output(
        ["git", "archive", COMMIT, "apps/client"], cwd=ROOT
    )
    with tarfile.open(fileobj=BytesIO(content)) as archive:
        for member in archive:
            if not member.isfile():
                continue
            path = Path(member.name).relative_to("apps/client")
            if path.parts[0] not in {"assets", "components", "css", "js", "VAdmin"} and not (
                len(path.parts) == 1 and path.suffix in {".html", ".css"}
            ):
                continue
            destination = CONTROL / path
            destination.parent.mkdir(parents=True, exist_ok=True)
            with archive.extractfile(member) as source:
                destination.write_bytes(source.read())
    marker.write_text(COMMIT + "\n")


class Preview(SimpleHTTPRequestHandler):
    def __init__(self, *args, database, **kwargs):
        self.database = database
        super().__init__(*args, directory=CLIENT, **kwargs)

    def json(self, value, status=200):
        data = json.dumps(value).encode()
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Cache-Control", "no-store")
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def do_GET(self):
        route = urlsplit(self.path).path
        if route == PREFIX + "results":
            with sqlite3.connect(self.database) as connection:
                records = dict(
                    (variant, (views, intents))
                    for variant, views, intents in connection.execute(
                        "SELECT variant, COUNT(*), SUM(intent) FROM exposure GROUP BY variant"
                    )
                )
            self.json([
                dict(variant=key, views=records.get(key, (0, 0))[0], intents=records.get(key, (0, 0))[1])
                for key in "ABCD"
            ])
        elif self.private_path():
            self.send_error(404)
        else:
            super().do_GET()

    def private_path(self):
        parts = Path(self.translate_path(self.path)).relative_to(CLIENT).parts
        return any(part == "data-base" or part.startswith(".") for part in parts)

    def do_HEAD(self):
        if self.private_path():
            self.send_error(404)
        else:
            super().do_HEAD()

    def do_POST(self):
        if urlsplit(self.path).path != PREFIX + "events":
            self.send_error(404)
            return
        try:
            size = int(self.headers.get("Content-Length", 0))
            if size <= 0 or size > 512:
                raise ValueError("Invalid event size")
            event = json.loads(self.rfile.read(size))
            visitor, variant, kind = (event[key] for key in ("visitor", "variant", "kind"))
            if not re.fullmatch(r"[0-9a-f]{32}", visitor) or variant not in "ABCD" or len(variant) != 1:
                raise ValueError("Invalid assignment")
            if kind not in {"view", "intent"}:
                raise ValueError("Invalid event")
        except (KeyError, ValueError, TypeError):
            self.json({"ok": False}, 400)
            return
        with sqlite3.connect(self.database) as connection:
            if kind == "view":
                connection.execute("INSERT OR IGNORE INTO exposure(visitor, variant) VALUES (?, ?)", (visitor, variant))
                changed = connection.execute("SELECT 1 FROM exposure WHERE visitor=? AND variant=?", (visitor, variant)).fetchone()
            else:
                changed = connection.execute("UPDATE exposure SET intent=1 WHERE visitor=? AND variant=?", (visitor, variant)).rowcount
        self.json({"ok": bool(changed)}, 200 if changed else 409)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--port", type=int, default=8765)
    parser.add_argument("--database", type=Path, default=CONTROL / ".metrics.sqlite")
    options = parser.parse_args()
    prepare_control()
    database = options.database
    with sqlite3.connect(database) as connection:
        connection.execute(
            "CREATE TABLE IF NOT EXISTS exposure (visitor TEXT PRIMARY KEY, variant TEXT NOT NULL, intent INTEGER NOT NULL DEFAULT 0)"
        )
    server = ThreadingHTTPServer(("127.0.0.1", options.port), partial(Preview, database=database))
    print(f"Comparador: http://localhost:{options.port}/experimento/", flush=True)
    server.serve_forever()


if __name__ == "__main__":
    main()
