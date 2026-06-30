import urllib.request

url = "https://www.w3.org/2010/05/video/media_recording.mp4"
try:
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
    response = urllib.request.urlopen(req)
    print(f"Status: {response.status}")
    print(f"Content Type: {response.headers.get('Content-Type')}")
    print(f"Content Length: {response.headers.get('Content-Length')}")
except Exception as e:
    print(f"Error: {e}")
