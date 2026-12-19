#!/usr/bin/env python3
"""Serve the prototype on loopback without build dependencies."""
import argparse
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parents[1]
PAGE = ('index.html', 'text/html; charset=utf-8')
FILES = {'/': PAGE, '/index.html': PAGE, '/sw.js': ('sw.js', 'text/javascript; charset=utf-8')}


class PreviewHandler(BaseHTTPRequestHandler):
    def do_GET(self):
        self.serve_app(True)

    def do_HEAD(self):
        self.serve_app(False)

    def serve_app(self, send_body):
        found = FILES.get(urlsplit(self.path).path)
        if not found:
            self.send_error(404)
            return
        try:
            body = (ROOT / found[0]).read_bytes()
        except OSError:
            self.send_error(500, f'Cannot read {found[0]}')
            return
        self.send_response(200)
        self.send_header('Content-Type', found[1])
        self.send_header('Content-Length', str(len(body)))
        self.send_header('Cache-Control', 'no-store')
        if getattr(self.server, 'offline', False):
            self.send_header('Content-Security-Policy', "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:")
        self.end_headers()
        if send_body:
            self.wfile.write(body)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--port', type=int, default=8000)
    parser.add_argument('--offline', action='store_true', help='Block external resources to exercise the unavailable-map fallback')
    args = parser.parse_args()
    if not 1 <= args.port <= 65535:
        parser.error('port must be between 1 and 65535')
    try:
        server = ThreadingHTTPServer(('127.0.0.1', args.port), PreviewHandler)
    except OSError as exc:
        parser.exit(1, f'Cannot start preview: {exc}. Try --port 8001.\n')
    server.offline = args.offline
    with server:
        print(f'LPC OIS preview: http://127.0.0.1:{args.port} (Ctrl+C to stop)', flush=True)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass


if __name__ == '__main__':
    main()
