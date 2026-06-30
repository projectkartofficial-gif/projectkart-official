import os
import re

def search_recursive():
    paths = [
        r"C:\Users\Pavan\Downloads",
        r"C:\Users\Pavan\Desktop"
    ]
    
    pattern = re.compile(r"^or[1-8]\.(png|jpg|jpeg|webp)$", re.IGNORECASE)
    
    print("Starting recursive search...")
    for base_path in paths:
        if os.path.exists(base_path):
            for root, dirs, files in os.walk(base_path):
                # Restrict depth to 2 levels to prevent hanging
                depth = root.count(os.sep) - base_path.count(os.sep)
                if depth > 2:
                    continue
                for f in files:
                    if pattern.match(f) or any(f.lower().startswith(f"or{i}") for i in range(1, 9)):
                        full_path = os.path.join(root, f)
                        print(f"Match found: {repr(full_path)} (size: {os.path.getsize(full_path)} bytes)")

search_recursive()
