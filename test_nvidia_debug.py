"""
Debug raw NVIDIA SSE response format.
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
    print()
    
    line_count = 0
    while True:
        line = resp.readline()
        if not line:
            break
        line_count += 1
        decoded = line.decode('utf-8', errors='ignore').strip()
        print(f"Line {line_count}: {decoded[:200]}")
        if line_count > 20:
            print("... (stopping after 20 lines)")
            break
    
    resp.close()
    print(f"\nTotal lines read: {line_count}")
except Exception as e:
    print(f"ERROR: {type(e).__name__}: {e}")
