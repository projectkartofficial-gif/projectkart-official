filepath = r"C:\Users\Pavan\.gemini\antigravity\scratch\project-selling-portfolio\index.html"

with open(filepath, "r", encoding="utf-8") as f:
    lines = f.readlines()

start_line = -1
end_line = -1

for i, line in enumerate(lines):
    if 'class="skills-playground-section"' in line or 'id="skills"' in line:
        if 'section' in line:
            start_line = i + 1
            print(f"Start of section at line {start_line}: {line.strip()}")
    if start_line != -1 and '</section>' in line:
        end_line = i + 1
        print(f"Potential end of section at line {end_line}: {line.strip()}")

# Find the exact matching pair
print(f"Selected range: {start_line} to {end_line}")
