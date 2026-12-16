"""
Test NVIDIA with non-streaming mode first.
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
    'stream': False
}

try:
    data = json.dumps(payload).encode()
    req = urllib.request.Request(AI_API_BASE, data=data, headers={
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'Authorization': 'Bearer ' + AI_API_KEY
    })
    print("Sending non-streaming request to NVIDIA...")
    resp = urllib.request.urlopen(req, timeout=30)
    print(f"Status: {resp.status}")
    raw = resp.read().decode('utf-8', errors='ignore')
    print(f"Response: {raw[:1000]}")
    resp.close()
except Exception as e:
    print(f"ERROR: {type(e).__name__}: {e}")
