#!/usr/bin/env python3
"""
Northstar · SAP ABAP Learning Platform
High-Performance Local Development & Static SPA Server

Features:
- Multi-threaded non-blocking HTTP request processing (ThreadingTCPServer)
- Zero-latency DNS suppression (disables slow reverse DNS lookups on Windows)
- SPA routing fallback: serves index.html for client-side navigation routes
- Comprehensive MIME type mapping (woff2, mjs, js, css, svg, json, etc.)
- UTF-8 clean output and CORS headers
"""

import os
import sys
import socket
import argparse
import posixpath
import urllib.parse
from http.server import SimpleHTTPRequestHandler
from socketserver import ThreadingTCPServer

class NorthstarHTTPHandler(SimpleHTTPRequestHandler):
    extensions_map = {
        '': 'application/octet-stream',
        '.html': 'text/html; charset=utf-8',
        '.css': 'text/css; charset=utf-8',
        '.js': 'application/javascript; charset=utf-8',
        '.mjs': 'application/javascript; charset=utf-8',
        '.json': 'application/json; charset=utf-8',
        '.png': 'image/png',
        '.jpg': 'image/jpeg',
        '.jpeg': 'image/jpeg',
        '.gif': 'image/gif',
        '.svg': 'image/svg+xml',
        '.ico': 'image/x-icon',
        '.webp': 'image/webp',
        '.woff': 'font/woff',
        '.woff2': 'font/woff2',
        '.ttf': 'font/ttf',
        '.eot': 'application/vnd.ms-fontobject',
        '.txt': 'text/plain; charset=utf-8',
    }

    def address_string(self):
        """Suppress reverse DNS lookup on Windows to prevent latency spikes."""
        return self.client_address[0]

    def end_headers(self):
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Cache-Control', 'no-cache')
        super().end_headers()

    def translate_path(self, path):
        """Translate URL path to filesystem path with SPA routing fallback."""
        parsed = urllib.parse.urlsplit(path)
        path = parsed.path
        path = posixpath.normpath(urllib.parse.unquote(path))
        words = path.split('/')
        words = filter(None, words)
        
        target_dir = os.path.abspath(self.directory)
        real_path = target_dir
        for word in words:
            if os.path.dirname(word) or word in (os.curdir, os.pardir):
                continue
            real_path = os.path.join(real_path, word)

        # If path exists or has a dot indicating an asset file, return it
        if os.path.exists(real_path):
            return real_path

        # If the file does not exist, check if it's an asset or an SPA client route
        base = os.path.basename(real_path)
        if '.' not in base:
            # SPA client route -> fallback to index.html
            index_path = os.path.join(target_dir, 'index.html')
            if os.path.exists(index_path):
                return index_path

        return real_path

def run(port=8000, directory=None):
    if directory is None:
        directory = os.path.dirname(os.path.abspath(__file__))
    os.chdir(directory)

    # Disable socket address reuse delay
    ThreadingTCPServer.allow_reuse_address = True
    
    # Try preferred port or find next available port
    target_port = port
    max_retries = 20
    httpd = None

    for attempt in range(max_retries):
        try:
            handler = lambda *args, **kwargs: NorthstarHTTPHandler(*args, directory=directory, **kwargs)
            httpd = ThreadingTCPServer(('127.0.0.1', target_port), handler)
            break
        except OSError as e:
            if e.errno in (10048, 98, 48):  # Port already in use
                target_port += 1
            else:
                raise

    if httpd is None:
        print(f"Error: Unable to bind to an open port starting from {port}")
        sys.exit(1)

    url = f"http://localhost:{target_port}/"
    print("=" * 65)
    print("  Northstar · SAP ABAP Learning Platform")
    print(f"  Local Offline Server active at: {url}")
    print(f"  Serving directory: {directory}")
    print("  Multi-threaded, SPA fallback routing enabled")
    print("  Press Ctrl+C to terminate.")
    print("=" * 65)

    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nShutting down server...")
        httpd.shutdown()
        httpd.server_close()
        print("Server stopped cleanly.")

if __name__ == '__main__':
    parser = argparse.ArgumentParser(description="Northstar SAP ABAP Learning Local Server")
    parser.add_argument('--port', type=int, default=8000, help="Port to serve on (default: 8000)")
    parser.add_argument('--dir', type=str, default=None, help="Directory to serve")
    args = parser.parse_args()
    run(port=args.port, directory=args.dir)
