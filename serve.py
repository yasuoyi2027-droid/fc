#!/usr/bin/env python3
"""SPA dev server com fallback pra index.html + mocks defensivos do /api para investigação."""
import http.server
import json
import os
import sys
import time
import uuid

PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8080
ROOT = os.path.dirname(os.path.abspath(__file__))

# Estado em memória: txids já pagos (mock avança para "pago" rapidamente)
_txids_criados_em = {}

class SPAHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)

    def _send_json(self, obj, status=200):
        body = json.dumps(obj).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def do_POST(self):
        if self.path.startswith("/api/pix-criar.php"):
            length = int(self.headers.get("Content-Length") or 0)
            try:
                self.rfile.read(length)
            except Exception:
                pass
            txid = "MOCK-" + uuid.uuid4().hex[:16].upper()
            _txids_criados_em[txid] = time.time()
            return self._send_json({
                "txid": txid,
                "status": "PENDING",
                "pago": False,
                "qrCode": "MOCK-ONLY-NAO-PAGAR",
                "mensagem": "mock local — nenhuma cobranca real criada",
            })
        self.send_response(404); self.end_headers()

    def do_GET(self):
        path = self.path.split("?", 1)[0].split("#", 1)[0]
        if path.startswith("/api/pix-status.php"):
            # Mock: 4s após criar, devolve pago=true. Assim o fluxo avança automaticamente.
            qs = self.path.split("?", 1)[1] if "?" in self.path else ""
            txid = None
            for kv in qs.split("&"):
                if kv.startswith("txid="):
                    txid = kv[5:]
            started = _txids_criados_em.get(txid, 0)
            pago = txid is not None and (time.time() - started) >= 4
            return self._send_json({"txid": txid, "pago": pago, "status": "PAID" if pago else "PENDING"})

        fs_path = os.path.join(ROOT, path.lstrip("/"))
        if not os.path.exists(fs_path) and "." not in os.path.basename(path):
            self.path = "/index.html"
        return super().do_GET()

    def log_message(self, fmt, *args):
        sys.stderr.write("%s - %s\n" % (self.address_string(), fmt % args))

if __name__ == "__main__":
    print(f"Serving site-original/ at http://localhost:{PORT}")
    print("Rotas SPA: / /resgate /quiz /resgatar /confirmar-retirada /pagamento /up1-/up6 /back-redirect")
    print("Mocks: POST /api/pix-criar.php -> txid; GET /api/pix-status.php -> pago=true 4s depois")
    print("Ctrl+C para parar.\n")
    http.server.ThreadingHTTPServer(("127.0.0.1", PORT), SPAHandler).serve_forever()
