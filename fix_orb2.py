import os
import re

filepath = r"c:\Users\Kailash Singh\Downloads\fridayofficals-main\fridayofficals-main\src\routes\index.tsx"
with open(filepath, 'r', encoding='utf-8') as f:
    content = f.read()

new_orb = '''function AIOrb() {
  return (
    <div className="relative w-full h-full max-w-[400px] max-h-[400px] grid place-items-center">
      {/* Centerpiece: The Geometric Neural Core */}
      <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full flex items-center justify-center">
        
        {/* Outer dashed ring */}
        <div className="absolute inset-0 rounded-full border-[1px] border-black/20 border-dashed animate-spin-slow" style={{ animationDuration: "30s" }} />

        {/* Orbit 1: Cyan Node */}
        <div className="absolute inset-[10%] rounded-full border-[0.5px] border-black/5 animate-spin-slow" style={{ animationDuration: "12s" }}>
           <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-cyan shadow-[0_0_20px_rgba(0,255,255,0.6)]" />
        </div>
        
        {/* Orbit 2: Magenta Node */}
        <div className="absolute inset-[25%] rounded-full border-[0.5px] border-black/5 animate-spin-slow" style={{ animationDuration: "18s", animationDirection: "reverse" }}>
           <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-3 h-3 rounded-full bg-magenta shadow-[0_0_15px_rgba(255,0,255,0.6)]" />
        </div>

        {/* Dynamic Activity Ring */}
        <div className="absolute inset-[40%] rounded-full border-[4px] border-black/5" />
        <div className="absolute inset-[40%] rounded-full border-[4px] border-transparent border-t-cyan border-l-magenta animate-spin-slow" style={{ animationDuration: "4s" }} />

        {/* Core Glass Prism */}
        <div className="absolute inset-[45%] rounded-full bg-[#fbfbfe] shadow-[0_20px_40px_-10px_rgba(0,0,0,0.2),inset_0_4px_10px_rgba(255,255,255,1)] border-[0.5px] border-black/10 flex items-center justify-center z-10 overflow-hidden">
           {/* Radar sweep inside the core */}
           <div className="absolute inset-[-50%] bg-[conic-gradient(from_0deg,transparent,rgba(0,255,255,0.2),rgba(255,0,255,0.2),transparent)] animate-spin-slow" style={{ animationDuration: "3s" }} />
           
           {/* The Brain / Center Icon */}
           <div className="relative bg-black w-14 h-14 rounded-full flex items-center justify-center shadow-xl">
              <Terminal size={20} className="text-white" />
           </div>
        </div>

      </div>
    </div>
  );
}'''

content = re.sub(r'function AIOrb\(\) \{.*?\n\}\n\n/\* ============ Reusable pieces ============ \*/', 
                 new_orb + '\n\n/* ============ Reusable pieces ============ */', 
                 content, flags=re.DOTALL)

with open(filepath, 'w', encoding='utf-8') as f:
    f.write(content)

print("Replaced AIOrb with Geometric Neural Core")
