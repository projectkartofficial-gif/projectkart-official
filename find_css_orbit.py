filepath = r"C:\Users\Pavan\.gemini\antigravity\scratch\project-selling-portfolio\index.css"

with open(filepath, "r", encoding="utf-8") as f:
    lines = f.readlines()

for i, line in enumerate(lines):
    if "orbit-node-inner" in line or "orbit-node" in line:
        print(f"Line {i+1}: {line.strip()}")
