import urllib.request

url = "https://player.vimeo.com/external/403844621.sd.mp4?s=d740c0345ca9675276e0339d2ec004fcf1c56f6c&profile_id=165&oauth2_token_id=57447761"
try:
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
    response = urllib.request.urlopen(req)
    print(f"Status: {response.status}")
    print(f"Content Type: {response.headers.get('Content-Type')}")
    print(f"Content Length: {response.headers.get('Content-Length')}")
except Exception as e:
    print(f"Error: {e}")
