filepath = r"C:\Users\Pavan\.gemini\antigravity\scratch\project-selling-portfolio\index.html"

with open(filepath, "r", encoding="utf-8") as f:
    lines = f.readlines()

for i, line in enumerate(lines):
    if "ProjectLaunchpad" in line or "project-launchpad" in line or "projectlaunchpad" in line:
        print(f"Line {i+1}: {line.strip()}")
