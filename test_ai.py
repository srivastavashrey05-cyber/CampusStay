"""
Test script to verify NVIDIA model (moonshotai/kimi-k3.1-pro) is responding
via /api/chat endpoint.

Usage:
    1. Make sure serve.py is running on port 5173
    2. Add your NVIDIA API key in serve.py line: AI_API_KEY = 'nvapi-...'
    3. Run: python test_ai.py
"""
import json
import urllib.request

BASE_URL = "http://localhost:5173"
CHAT_ENDPOINT = BASE_URL + "/api/chat"


def post_chat(message, step="greeting", prefs=None):
    """Send a message to /api/chat and return raw response."""
    if prefs is None:
        prefs = {}
    payload = json.dumps({
        "message": message,
        "step": step,
        "prefs": prefs,
        "history": []
    }).encode("utf-8")

    req = urllib.request.Request(
        CHAT_ENDPOINT,
        data=payload,
        headers={"Content-Type": "application/json"},
        method="POST"
    )
    try:
        with urllib.request.urlopen(req, timeout=60) as resp:
            content_type = resp.headers.get("Content-Type", "")
            raw = resp.read()
            return resp.status, content_type, raw
    except Exception as e:
        return None, None, str(e).encode("utf-8")


def print_result(label, status, content_type, raw):
    print("=" * 60)
    print(f"TEST: {label}")
    print(f"Status: {status}")
    print(f"Content-Type: {content_type}")
    print("-" * 60)

    try:
        text = raw.decode("utf-8")
    except Exception:
        text = str(raw)

    # Try to parse as JSON (rule-based fallback returns JSON)
    if content_type and "application/json" in content_type:
        try:
            data = json.loads(text)
            print("Source:", data.get("source", "unknown"))
            print("Reply:", data.get("reply", "(no reply)"))
        except Exception:
            print("RAW (streaming / non-JSON):")
            print(text[:1500])
    else:
        # Streaming SSE response from NVIDIA
        print("RAW SSE stream (first 1500 chars):")
        print(text[:1500])
        print("..." if len(text) > 1500 else "")


def main():
    print(">>> NVIDIA Model Response Test <<<")
    print(f"Target: {CHAT_ENDPOINT}")
    print()

    # Test 1: Greeting
    s1, c1, r1 = post_chat("hi", step="greeting", prefs={})
    print_result("Greeting ('hi')", s1, c1, r1)
    print()

    # Test 2: City
    s2, c2, r2 = post_chat("Mumbai", step="city", prefs={})
    print_result("City ('Mumbai')", s2, c2, r2)
    print()

    # Test 3: Budget
    s3, c3, r3 = post_chat("12000", step="budget", prefs={"city": "Mumbai"})
    print_result("Budget ('12000')", s3, c3, r3)
    print()

    # Test 4: Done flow
    s4, c4, r4 = post_chat("2-sharing", step="share", prefs={"city": "Mumbai", "budget": 12000, "gender": "boys", "food": False})
    print_result("Sharing ('2-sharing')", s4, c4, r4)

    print("=" * 60)
    print("Done. Check above for NVIDIA model response.")
    print("If you see 'source: rule' -> API key not set or NVIDIA unreachable.")
    print("If you see 'source: ai' -> NVIDIA model is responding!")


if __name__ == "__main__":
    main()
