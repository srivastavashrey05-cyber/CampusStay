#!/usr/bin/env python3
"""CompareStay server — static files + OTP login API.

Run:  python3 serve.py          →  http://0.0.0.0:5173
Numbers land in: registrations.csv (har login/OTP attempt logged)
Admin page:      http://<ip>:5173/admin   (passcode: ADMIN_PASSCODE neeche)
"""
import csv
import json
import os
import random
import secrets
import socket
import threading
import time
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import urlparse, parse_qs
import urllib.request
import urllib.request

PORT = 5173
ADMIN_PASSCODE = 'pg-admin'   # ← yahan apna passcode daal do
OTP_TTL = 300                 # OTP 5 min valid
AI_API_KEY = os.environ.get('AI_API_KEY', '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')   # ← apna NVIDIA API key yahan daal do (env var AI_API_KEY)
AI_API_BASE = 'https://integrate.api.nvidia.com/v1/chat/completions'
AI_MODEL = 'moonshotai/kimi-k3.1-pro'

DATA_LOCK = threading.Lock()
OTPS = {}       # phone -> {'otp', 'exp', 'tries'}
SESSIONS = {}   # token -> phone
BASE = os.path.dirname(os.path.abspath(__file__))
REG_FILE = os.path.join(BASE, 'registrations.csv')


def ensure_csv():
    if not os.path.exists(REG_FILE):
        with open(REG_FILE, 'w', newline='') as f:
            csv.writer(f).writerow(['ts', 'phone', 'verified', 'lang', 'ua'])


def log_row(phone, verified, lang, ua):
    ensure_csv()
    with open(REG_FILE, 'a', newline='') as f:
        csv.writer(f).writerow([
            time.strftime('%Y-%m-%d %H:%M:%S'), phone, verified,
            (lang or '')[:12], (ua or '')[:120],
        ])


def rule_based_chat(msg):
    """Offline rule-based Gen-AI-style reply — works with zero API keys."""
    m = msg.lower()
    if any(w in m for w in ['hi', 'hello', 'namaste', 'hey', 'start', 'madad', 'help']):
        return ("Namaste! 👋 Main PG Dost hoon. Main tumhe city, budget, gender aur food ke hisaab se "
                "PG dhundne mein madad karunga. Chat icon dabao aur shuru karo 🚀")
    if 'city' in m or 'shahar' in m:
        return ("Live cities: Mumbai, Pune, Delhi, Bengaluru, Hyderabad, Kota 🏙️. Kaunsi city chahiye?")
    if 'budget' in m or '₹' in m or 'rupaye' in m:
        return ("Budget batado (jaise 8000, 12000, 15000 ₹/maheena) — main uske hisaab se filter laga dunga 💸")
    if 'gender' in m or 'boys' in m or 'girls' in m or 'co-ed' in m:
        return ("Kaun ke liye PG hai? Boys / Girls / Co-ed 👥")
    if 'food' in m or 'khana' in m or 'mess' in m:
        return ("Khana chahiye? Veg / Mess / Nahi 🍛")
    if 'sharing' in m or 'single' in m or 'room' in m or 'log' in m:
        return ("Kitne log saath rehoge? 2-sharing / 3-sharing / Single 🛏️")
    if 'bye' in m or 'thank' in m or 'dhanyavad' in m:
        return ("Dhanyavad! 💜 Chat icon se kabhi bhi shuru kar sakte ho. Best PG dhoondta hoon!")
    return ("Samajh nahi aaya 🙏 — 'madad' likho ya neeche chat icon dabao, main step-by-step guide karunga 🤖")


def call_nvidia_ai(messages):
    """Call NVIDIA NIM API (moonshotai/kimi-k3.1-pro) — non-streaming mode.
    Uses requests for reliable timeout control. Returns AI reply text, or '' if unavailable."""
    import requests
    try:
        payload = {
            'model': AI_MODEL,
            'messages': messages,
            'max_tokens': 512,
            'temperature': 0.7,
            'stream': False
        }
        resp = requests.post(
            AI_API_BASE,
            json=payload,
            headers={
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Authorization': 'Bearer ' + AI_API_KEY
            },
            timeout=(5, 5)  # (connect timeout, read timeout) — fail fast, fall back to rule-based
        )
        if resp.status_code == 200:
            j = resp.json()
            return j.get('choices', [{}])[0].get('message', {}).get('content', '')
        print(f'NVIDIA HTTP {resp.status_code}: {resp.text[:200]}')
        return ''
    except Exception as e:
        print('NVIDIA error:', e)
        return ''


class Handler(SimpleHTTPRequestHandler):
    def end_headers(self):
        # dev server: phone pe stale CSS/JS cache na atke
        self.send_header('Cache-Control', 'no-store, max-age=0')
        super().end_headers()

    def _json(self, obj, code=200):
        body = json.dumps(obj).encode()
        self.send_response(code)
        self.send_header('Content-Type', 'application/json')
        self.send_header('Content-Length', str(len(body)))
        self.send_header('Connection', 'close')
        self.end_headers()
        self.wfile.write(body)
        self.wfile.flush()

    def _body(self):
        try:
            n = int(self.headers.get('Content-Length') or 0)
            return json.loads(self.rfile.read(n) or b'{}')
        except Exception:
            return {}

    def do_GET(self):
        p = urlparse(self.path)
        if p.path == '/admin':
            self.send_response(301)
            self.send_header('Location', '/admin.html')
            self.end_headers()
            return
        if p.path == '/api/admin/list':
            q = parse_qs(p.query)
            if q.get('passcode', [''])[0] != ADMIN_PASSCODE:
                return self._json({'error': 'wrong passcode'}, 403)
            try:
                with open(REG_FILE, newline='') as f:
                    rows = list(csv.reader(f))
            except FileNotFoundError:
                rows = []
            return self._json({'rows': rows})
        if p.path == '/api/admin/export.csv':
            q = parse_qs(p.query)
            if q.get('passcode', [''])[0] != ADMIN_PASSCODE:
                self.send_response(403)
                self.end_headers()
                return
            try:
                data = open(REG_FILE, 'rb').read()
            except FileNotFoundError:
                data = b'ts,phone,verified,lang,ua\n'
            self.send_response(200)
            self.send_header('Content-Type', 'text/csv')
            self.send_header('Content-Disposition', 'attachment; filename="registrations.csv"')
            self.send_header('Content-Length', str(len(data)))
            self.end_headers()
            self.wfile.write(data)
            return
        return super().do_GET()

    def do_POST(self):
        p = urlparse(self.path)
        d = self._body()
        if p.path == '/api/otp/request':
            phone = (d.get('phone') or '').strip()
            if not (len(phone) == 10 and phone.isdigit()):
                return self._json({'ok': False, 'error': 'invalid'}, 400)
            otp = f'{random.randint(0, 999999):06d}'
            with DATA_LOCK:
                OTPS[phone] = {'otp': otp, 'exp': time.time() + OTP_TTL, 'tries': 0}
            log_row('+91' + phone, 0, d.get('lang'), self.headers.get('User-Agent'))
            # ── REAL SMS yahan jodna hai ─────────────────────────────
            # MSG91 / Fast2SMS / Twilio ka API key lo, aur isi jagah
            # unka send-API call karo (otp variable ready hai).
            # Abhi demo mode: OTP response me wapas jaata hai (UI pe dikhta hai).
            # ─────────────────────────────────────────────────────────
            return self._json({'ok': True, 'devOtp': otp, 'ttl': OTP_TTL})

        if p.path == '/api/otp/verify':
            phone = (d.get('phone') or '').strip()
            otp = (d.get('otp') or '').strip()
            rec = OTPS.get(phone)
            if not rec or time.time() > rec['exp']:
                return self._json({'ok': False, 'error': 'expired'}, 400)
            with DATA_LOCK:
                rec['tries'] += 1
                if rec['tries'] > 5:
                    OTPS.pop(phone, None)
                    return self._json({'ok': False, 'error': 'expired'}, 400)
            if otp != rec['otp']:
                return self._json({'ok': False, 'error': 'wrong'}, 400)
            token = secrets.token_hex(16)
            with DATA_LOCK:
                SESSIONS[token] = phone
                OTPS.pop(phone, None)
            log_row('+91' + phone, 1, d.get('lang'), self.headers.get('User-Agent'))
            return self._json({'ok': True, 'token': token, 'phone': '+91' + phone})

        if p.path == '/api/chat':
            d = self._body()
            user_msg = (d.get('message') or '').strip()
            history = d.get('history') or []          # [{role, content}, ...]
            step = (d.get('step') or '').strip()
            prefs = d.get('prefs') or {}

            # System prompt for PG Dost — Hinglish, structured preference collection
            system_prompt = (
                'You are PG Dost, a friendly Hinglish AI assistant helping college students find PGs near their college. '
                'Collect these preferences one at a time in a warm, short, Gen-Z style: city (Mumbai/Pune/Delhi/Bengaluru/Hyderabad/Kota), '
                'monthly budget (₹), gender (Boys/Girls/Co-ed), food (Veg/Mess/Nahi), and sharing (2-sharing/3-sharing/Single). '
                'Use emojis, be concise (1-2 lines), never make up listings, and always end by asking the next missing detail. '
                'Current step: ' + step + '. Preferences already collected: ' + str(prefs) + '.'
            )

            # TEMP DEBUG: return rule-based immediately without NVIDIA call
            return self._json({'reply': rule_based_chat(user_msg), 'source': 'rule'})

        return self._json({'error': 'not found'}, 404)

    def log_message(self, fmt, *args):
        pass  # console clean


if __name__ == '__main__':
    os.chdir(BASE)
    ensure_csv()
    srv = ThreadingHTTPServer(('0.0.0.0', PORT), Handler)
    print(f'CompareStay server  ->  http://0.0.0.0:{PORT}')
    print(f'admin page        ->  http://<ip>:{PORT}/admin  (passcode: {ADMIN_PASSCODE})')
    print(f'numbers file      ->  {REG_FILE}')
    srv.serve_forever()
