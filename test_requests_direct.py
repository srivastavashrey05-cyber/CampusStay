import requests
import json

AI_API_KEY = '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'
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

print("Sending to NVIDIA...")
try:
    resp = requests.post(
        AI_API_BASE,
        json=payload,
        headers={
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization': 'Bearer ' + AI_API_KEY
        },
        timeout=(10, 10)
    )
    print(f"Status: {resp.status_code}")
    print(f"Response: {resp.text[:500]}")
except Exception as e:
    print(f"ERROR: {type(e).__name__}: {e}")
