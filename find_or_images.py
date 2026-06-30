import os
import glob
import shutil

def find_and_copy_images():
    paths = [
        r"C:\Users\Pavan\Downloads",
        r"C:\Users\Pavan\Desktop",
        r"C:\Users\Pavan\Documents"
    ]
    
    dest_dir = r"C:\Users\Pavan\.gemini\antigravity\scratch\project-selling-portfolio\images"
    
    copied_count = 0
    # Search for files named or1.png to or8.png or similar (case-insensitive)
    for path in paths:
        if os.path.exists(path):
            print(f"Scanning {path}...")
            # Match or1.png to or8.png
            for i in range(1, 9):
                for ext in ["png", "jpg", "jpeg", "webp"]:
                    pattern = os.path.join(path, f"or{i}.{ext}")
                    matches = glob.glob(pattern)
                    # Also check uppercase extension
                    pattern_upper = os.path.join(path, f"or{i}.{ext.upper()}")
                    matches += glob.glob(pattern_upper)
                    
                    for f in matches:
                        # Destination filename is always lowercased orX.png (or original extension)
                        filename = f"or{i}.{ext}"
                        dest_path = os.path.join(dest_dir, filename)
                        print(f"  Found matching image: {repr(f)} -> copying to {dest_path}")
                        shutil.copy2(f, dest_path)
                        copied_count += 1
                        
    print(f"Total images copied: {copied_count}")
    return copied_count

find_and_copy_images()
