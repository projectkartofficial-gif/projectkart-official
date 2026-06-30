import re

def find_occurrences(filepath):
    with open(filepath, "r", encoding="utf-8") as f:
        lines = f.readlines()
    for i, line in enumerate(lines):
        if "ProjectLaunchpad" in line or "project-launchpad" in line:
            print(f"{filepath} Line {i+1}: {line.strip()}")

find_occurrences(r"C:\Users\Pavan\.gemini\antigravity\scratch\project-selling-portfolio\index.html")
find_occurrences(r"C:\Users\Pavan\.gemini\antigravity\scratch\project-selling-portfolio\index.js")
