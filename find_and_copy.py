import os
import glob
import shutil

def search_and_copy():
    paths = [
        r"C:\Users\Pavan\Downloads",
        r"C:\Users\Pavan\Desktop",
        r"C:\Users\Pavan\Documents"
    ]
    
    target_dest = r"C:\Users\Pavan\.gemini\antigravity\scratch\project-selling-portfolio\images\background.mp4"
    
    found_any = False
    for path in paths:
        if os.path.exists(path):
            try:
                for root, dirs, files in os.walk(path):
                    # Only check top level to avoid deep recursion hang
                    if root != path:
                        continue
                    for f in files:
                        f_lower = f.lower()
                        if "background" in f_lower or "bg" in f_lower or "matrix" in f_lower or "video" in f_lower:
                            if f_lower.endswith(".mp4"):
                                full_path = os.path.join(root, f)
                                print(f"Match found: {repr(full_path)} (size: {os.path.getsize(full_path)})")
                                
                                # Copy it
                                print(f"Copying to {target_dest}...")
                                shutil.copy2(full_path, target_dest)
                                print("Copy complete!")
                                found_any = True
                                return True
            except Exception as e:
                print(f"Error scanning {path}: {e}")
                
    if not found_any:
        print("No matching video files (background/bg/matrix/video) found in user directories.")
    return False

search_and_copy()
