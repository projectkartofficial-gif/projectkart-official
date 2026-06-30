def check_brackets(filepath):
    with open(filepath, "r", encoding="utf-8") as f:
        content = f.read()
    
    stack = []
    brackets = {')': '(', '}': '{', ']': '['}
    
    for i, char in enumerate(content):
        if char in brackets.values():
            stack.append((char, i))
        elif char in brackets.keys():
            if not stack:
                print(f"Unmatched closing bracket '{char}' at index {i}")
                return False
            top, idx = stack.pop()
            if top != brackets[char]:
                print(f"Mismatch: '{top}' at {idx} closed by '{char}' at {i}")
                return False
    if stack:
        print(f"Unmatched opening brackets remaining: {len(stack)}")
        for b, idx in stack[:5]:
            print(f"  '{b}' at index {idx}")
        return False
    print(f"Brackets match OK for {filepath}")
    return True

check_brackets(r"C:\Users\Pavan\.gemini\antigravity\scratch\project-selling-portfolio\index.js")
