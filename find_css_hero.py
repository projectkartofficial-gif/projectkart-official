filepath = r"C:\Users\Pavan\.gemini\antigravity\scratch\project-selling-portfolio\index.css"

with open(filepath, "r", encoding="utf-8") as f:
    lines = f.readlines()

for i, line in enumerate(lines):
    if ".hero-bg-wrapper" in line:
        print(f"Found at line {i+1}")
