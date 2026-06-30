import urllib.request
import urllib.error

try:
    response = urllib.request.urlopen("http://127.0.0.1:8085/")
    print(f"Status: {response.status}")
    print("Headers:")
    for key, val in response.getheaders():
        print(f"  {key}: {val}")
    print("\nContent Snippet:")
    print(response.read()[:500].decode("utf-8"))
except Exception as e:
    print(f"Error requesting page: {e}")
