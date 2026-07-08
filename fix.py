import os

filepath = r"c:\Users\Kailash Singh\Downloads\fridayofficals-main\fridayofficals-main\src\routes\index.tsx"
with open(filepath, 'r', encoding='utf-8') as f:
    content = f.read()

# Fix hardcoded background
content = content.replace('style={{ background: "#060608" }}', 'style={{ background: "#fbfbfe" }}')

# Fix button text color
content = content.replace('bg-gradient-to-r from-cyan via-electric to-magenta text-black', 'bg-gradient-to-r from-cyan via-electric to-magenta text-white')

# Fix the main F-orb background to be white
content = content.replace('bg-[#0a0a12]', 'bg-white')

# Make the outer glow softer for light theme
content = content.replace('glow-cyan', 'shadow-xl shadow-cyan/20')

# Make some borders lighter
content = content.replace('border-black/10', 'border-black/5')

with open(filepath, 'w', encoding='utf-8') as f:
    f.write(content)
print('Fixed index.tsx')
