#!/usr/bin/env python3
"""Serve the mock IT Docked Apps on separate ports.

Each app is a static directory with index.html, app.css, and
.well-known/gatedock/metadata.json. Bind 0.0.0.0 so a GateDock
container can reach the host through host.docker.internal.
"""

from __future__ import annotations

import argparse
import functools
import http.server
import signal
import sys
import threading
from pathlib import Path

HERE = Path(__file__).resolve().parent

APPS = [
    ("network", 9101),
    ("ipam", 9102),
    ("k8s", 9103),
    ("telephony", 9104),
    ("dns", 9105),
    ("lb", 9106),
]


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, format: str, *args) -> None:  # noqa: A003
        return

    def end_headers(self) -> None:
        self.send_header("Cache-Control", "no-store")
        super().end_headers()


def serve(app_id: str, port: int) -> http.server.ThreadingHTTPServer:
    directory = HERE / app_id
    handler = functools.partial(QuietHandler, directory=str(directory))
    httpd = http.server.ThreadingHTTPServer(("0.0.0.0", port), handler)
    thread = threading.Thread(target=httpd.serve_forever, daemon=True)
    thread.start()
    print(f"{app_id} http://127.0.0.1:{port}/", flush=True)
    return httpd


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--print-urls", action="store_true")
    args = parser.parse_args()
    if args.print_urls:
        for app_id, port in APPS:
            print(f"{app_id}={port}")
        return 0

    servers = [serve(app_id, port) for app_id, port in APPS]
    stop = threading.Event()

    def shutdown(*_args) -> None:
        stop.set()

    signal.signal(signal.SIGINT, shutdown)
    signal.signal(signal.SIGTERM, shutdown)
    stop.wait()
    for httpd in servers:
        httpd.shutdown()
    return 0


if __name__ == "__main__":
    sys.exit(main())
