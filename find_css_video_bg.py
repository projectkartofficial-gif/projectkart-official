filepath = r"C:\Users\Pavan\.gemini\antigravity\scratch\project-selling-portfolio\index.css"

with open(filepath, "r", encoding="utf-8") as f:
    lines = f.readlines()

for i, line in enumerate(lines):
    if ".hero-video-bg" in line:
        print(f"Found .hero-video-bg at line {i+1}")
