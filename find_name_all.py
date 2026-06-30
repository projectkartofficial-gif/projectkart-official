import re

def find_occurrences(filepath):
    with open(filepath, "r", encoding="utf-8") as f:
        content = f.read()
    
    # Case-insensitive search for anything resembling projectlaunchpad
    matches = list(re.finditer(r"project[-]?launchpad", content, re.IGNORECASE))
    print(f"File {filepath}: found {len(matches)} matches")
    for m in matches:
        start = max(0, m.start() - 60)
        end = min(len(content), m.end() + 60)
        print(f"Match at index {m.start()}: {content[start:end].strip()}")
        print("-" * 40)

find_occurrences(r"C:\Users\Pavan\.gemini\antigravity\scratch\project-selling-portfolio\index.html")
find_occurrences(r"C:\Users\Pavan\.gemini\antigravity\scratch\project-selling-portfolio\index.js")
