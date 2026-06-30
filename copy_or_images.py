import os
import shutil

src_dir = r"C:\Users\Pavan\Desktop\project-selling-portfolio\images"
dest_dir = r"C:\Users\Pavan\.gemini\antigravity\scratch\project-selling-portfolio\images"

os.makedirs(dest_dir, exist_ok=True)

for i in range(1, 9):
    src = os.path.join(src_dir, f"or{i}.png")
    dest = os.path.join(dest_dir, f"or{i}.png")
    if os.path.exists(src):
        print(f"Copying {src} -> {dest}")
        shutil.copy2(src, dest)
    else:
        print(f"Source not found: {src}")
