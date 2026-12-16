"""
Direct NVIDIA API test to debug why /api/chat falls back to rule-based.
"""
import json
import urllib.request
import os

AI_API_KEY = os.environ.get('AI_API_KEY', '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')
AI_API_BASE = 'https://integrate.api.nvidia.com/v1/chat/completions'
AI_MODEL = 'moonshotai/kimi-k3.1-pro'

payload = {
    'model': AI_MODEL,
    'messages': [
        {'role': 'system', 'content': 'You are a helpful assistant.'},
        {'role': 'user', 'content': 'Say hello in one line.'}
    ],
    'max_tokens': 50,
    'temperature': 0.7,
    'stream': True
}

try:
    data = json.dumps(payload).encode()
    req = urllib.request.Request(AI_API_BASE, data=data, headers={
        'Content-Type': 'application/json',
        'Accept': 'text/event-stream',
        'Authorization': 'Bearer ' + AI_API_KEY
    })
    print("Sending request to NVIDIA...")
    resp = urllib.request.urlopen(req, timeout=20)
    print(f"Status: {resp.status}")
    print(f"Headers: {dict(resp.headers)}")
    print()
    
    ai_text = ''
    while True:
        line = resp.readline()
        if not line:
            break
        line = line.decode('utf-8', errors='ignore').strip()
        if line.startswith('data: '):
            chunk = line[6:].strip()
            if chunk == '[DONE]':
                break
            try:
                j = json.loads(chunk)
                delta = j.get('choices', [{}])[0].get('delta', {}).get('content', '')
                if delta:
                    ai_text += delta
                    print(delta, end='', flush=True)
            except Exception as e:
                print(f"\nParse error: {e}")
    
    print()
    print()
    print("=" * 50)
    print(f"Full response: {ai_text}")
except Exception as e:
    print(f"ERROR: {type(e).__name__}: {e}")
