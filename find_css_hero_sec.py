filepath = r"C:\Users\Pavan\.gemini\antigravity\scratch\project-selling-portfolio\index.css"

with open(filepath, "r", encoding="utf-8") as f:
    lines = f.readlines()

for i, line in enumerate(lines):
    if ".hero-section {" in line:
        print(f"Found .hero-section at line {i+1}")
