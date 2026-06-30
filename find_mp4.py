import os
import glob

def search_folders():
    paths = [
        r"C:\Users\Pavan\Downloads",
        r"C:\Users\Pavan\Desktop",
        r"C:\Users\Pavan\Documents"
    ]
    
    for path in paths:
        if os.path.exists(path):
            print(f"Scanning {path}...")
            files = glob.glob(os.path.join(path, "*.mp4")) + glob.glob(os.path.join(path, "*.MP4"))
            for f in files:
                print(f"  Found video: {f} (size: {os.path.getsize(f)} bytes)")

search_folders()
