import importlib.util
import unittest
import http.server
import tempfile
import threading
from pathlib import Path

spec = importlib.util.spec_from_file_location('capture', Path(__file__).parents[1] / 'skills/pdb-workbench/scripts/capture.py')
capture = importlib.util.module_from_spec(spec)
spec.loader.exec_module(capture)

class DecodeTests(unittest.TestCase):
    def test_http_charset_takes_precedence(self):
        data = '<meta charset="utf-8"><title>Привет</title>'.encode('cp1251')
        self.assertIn('Привет', capture.decode_page(data, 'windows-1251'))

    def test_unknown_header_falls_back_to_document(self):
        self.assertIn('Привет', capture.decode_page('<meta charset="windows-1251">Привет'.encode('cp1251'), 'unknown-charset'))

    def test_collect_reads_http_header(self):
        class Handler(http.server.BaseHTTPRequestHandler):
            def do_GET(self):
                self.send_response(200)
                self.send_header('Content-Type', 'text/html; charset=windows-1251')
                self.end_headers()
                self.wfile.write('<title>Привет</title><p>Привет</p>'.encode('cp1251'))
            def log_message(self, *args):
                pass
        server = http.server.HTTPServer(('127.0.0.1', 0), Handler)
        thread = threading.Thread(target=server.serve_forever, daemon=True)
        thread.start()
        try:
            with tempfile.TemporaryDirectory() as directory:
                output = Path(directory) / 'book.html'
                capture.collect('http://127.0.0.1:%d/' % server.server_port, output, 'test', 0, 1)
                self.assertIn('Привет', output.read_text(encoding='utf-8'))
        finally:
            server.shutdown()
            thread.join()
            server.server_close()

    def test_invalid_bytes_are_reported(self):
        with self.assertRaises(UnicodeError):
            capture.decode_page(b'\xff', None)

if __name__ == '__main__':
    unittest.main()
