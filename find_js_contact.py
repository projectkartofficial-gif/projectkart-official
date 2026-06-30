filepath = r"C:\Users\Pavan\.gemini\antigravity\scratch\project-selling-portfolio\index.js"

with open(filepath, "r", encoding="utf-8") as f:
    lines = f.readlines()

for i, line in enumerate(lines):
    if "contact" in line or "project-submission" in line:
        print(f"Line {i+1}: {line.strip()}")
