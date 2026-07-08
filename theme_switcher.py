import os

filepath = r"c:\Users\Kailash Singh\Downloads\fridayofficals-main\fridayofficals-main\src\routes\index.tsx"

with open(filepath, 'r', encoding='utf-8') as f:
    content = f.read()

# Replacements for light theme
content = content.replace("text-white", "text-black")
content = content.replace("bg-white", "bg-black")
content = content.replace("border-white", "border-black")
content = content.replace("bg-[#0a0a12]", "bg-[#fbfbfe]")
content = content.replace('stroke="white"', 'stroke="black"')
content = content.replace('fill="white"', 'fill="black"')

with open(filepath, 'w', encoding='utf-8') as f:
    f.write(content)
print("Replaced classes in index.tsx")
