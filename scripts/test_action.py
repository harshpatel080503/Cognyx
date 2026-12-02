import urllib.request
import json

req_data = {
  "symbol": ["TSLA"],
  "date": "2025-01-15",
  "price": {"TSLA": 244.12},
  "history_prices": {"TSLA": [{"date": "2025-01-14", "price": 240.0}]},
  "news": {"TSLA": ["Tesla reports quarterly earnings with strong delivery numbers."]},
  "filing_k": {"TSLA": "Annual report details sustained gross margins."},
  "filing_q": {"TSLA": "Quarterly filing details operational efficiency."},
  "momentum": {"TSLA": "bullish"}
}

req = urllib.request.Request(
    'http://localhost:7860/trading_action/',
    data=json.dumps(req_data).encode('utf-8'),
    headers={'Content-Type': 'application/json'},
    method='POST'
)

try:
    with urllib.request.urlopen(req, timeout=30) as resp:
        print('Status:', resp.status, resp.read().decode('utf-8'))
except urllib.error.HTTPError as e:
    print('HTTPError:', e.code, e.read().decode('utf-8'))
except Exception as e:
    print('Error:', e)
