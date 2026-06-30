import urllib.request

url = "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"
try:
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
    response = urllib.request.urlopen(req)
    print(f"Status: {response.status}")
    print(f"Content Type: {response.headers.get('Content-Type')}")
    print(f"Content Length: {response.headers.get('Content-Length')}")
except Exception as e:
    print(f"Error: {e}")
