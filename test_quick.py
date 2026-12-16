"""
Quick single-call test for NVIDIA /api/chat endpoint.
"""
import json
import urllib.request

payload = json.dumps({
    "message": "hi",
    "step": "greeting",
    "prefs": {},
    "history": []
}).encode("utf-8")

req = urllib.request.Request(
    "http://localhost:5173/api/chat",
    data=payload,
    headers={"Content-Type": "application/json"},
    method="POST"
)

try:
    print("Sending request to /api/chat...")
    with urllib.request.urlopen(req, timeout=20) as resp:
        print(f"Status: {resp.status}")
        print(f"Content-Type: {resp.headers.get('Content-Type')}")
        raw = resp.read().decode("utf-8", errors="ignore")
        print(f"Response: {raw[:500]}")
except Exception as e:
    print(f"ERROR: {type(e).__name__}: {e}")
