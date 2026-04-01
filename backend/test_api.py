import requests
import json
import sys
sys.stdout.reconfigure(encoding='utf-8')

url = "http://localhost:8000/ai/chat"

# Test Farmer
payload_farmer = {
    "messages": [{"role": "user", "content": "Xin chao ban"}],
    "user_role": "farmer"
}
print("=== TEST FARMER ===")
r = requests.post(url, json=payload_farmer, timeout=30)
print(f"Status: {r.status_code}")
data = r.json()
print(f"Response length: {len(data.get('response', ''))}")
print(f"Session ID: {data.get('session_id', 'N/A')}")
print(f"First 200 chars: {data.get('response', '')[:200]}")

# Test Buyer
payload_buyer = {
    "messages": [{"role": "user", "content": "Lam sao de chon sau rieng ngon?"}],
    "user_role": "buyer"
}
print("\n=== TEST BUYER ===")
r2 = requests.post(url, json=payload_buyer, timeout=30)
print(f"Status: {r2.status_code}")
data2 = r2.json()
print(f"Response length: {len(data2.get('response', ''))}")
print(f"Session ID: {data2.get('session_id', 'N/A')}")
print(f"First 200 chars: {data2.get('response', '')[:200]}")
