# Liten lokal mottagare (port 8799): sparar kartbilder och varldar.json som fanga_kartor.js skickar med POST.
import base64, os, sys
from http.server import BaseHTTPRequestHandler, HTTPServer
from urllib.parse import urlparse, parse_qs

UT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "kartor")  # scripts/karta/kartor/ (ignoreras av git)
os.makedirs(UT, exist_ok=True)


class H(BaseHTTPRequestHandler):
    def do_POST(self):
        q = parse_qs(urlparse(self.path).query)
        namn = os.path.basename(q.get("namn", ["fil"])[0])
        data = self.rfile.read(int(self.headers.get("Content-Length", 0))).decode("utf-8")
        if data.startswith("data:"):
            data = base64.b64decode(data.split(",", 1)[1])
            open(os.path.join(UT, namn), "wb").write(data)
        else:
            open(os.path.join(UT, namn), "w", encoding="utf-8").write(data)
        self.send_response(200)
        self.send_header("Access-Control-Allow-Origin", "*")
        self.end_headers()
        self.wfile.write(b"ok")

    def log_message(self, *a):
        pass


HTTPServer(("127.0.0.1", 8799), H).serve_forever()
