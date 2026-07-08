import os
import re

filepath = r"c:\Users\Kailash Singh\Downloads\fridayofficals-main\fridayofficals-main\src\routes\index.tsx"
with open(filepath, 'r', encoding='utf-8') as f:
    content = f.read()

new_orb = '''function AIOrb() {
  const wrap = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState(false);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    let raf = 0;
    let tx = 0, ty = 0;
    let targetTx = 0, targetTy = 0;
    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const dx = (e.clientX - cx) / (r.width / 2);
      const dy = (e.clientY - cy) / (r.height / 2);
      targetTx = dx * 10;
      targetTy = dy * 10;
    };
    const tick = () => {
      tx += (targetTx - tx) * 0.1;
      ty += (targetTy - ty) * 0.1;
      el.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("mousemove", onMove);
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={wrap}
      className="relative w-full h-full max-w-[420px] max-h-[420px] grid place-items-center"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-cyan/20 to-magenta/20 blur-[80px] pointer-events-none" />

      <div className="absolute w-[80%] h-[80%] rounded-full overflow-hidden shadow-2xl shadow-black/10 transition-transform duration-700" style={{ transform: hover ? "scale(1.05)" : "scale(1)" }}>
        <div 
          className="absolute inset-0 w-[200%] h-[200%] -top-[50%] -left-[50%]"
          style={{
            background: "conic-gradient(from 0deg, #ffffff, #e0f2fe, #fdf4ff, #ffffff, #e0f2fe)",
            filter: "blur(20px)",
            animation: "spin 20s linear infinite"
          }}
        />
        <div className="absolute top-[20%] left-[20%] w-[60%] h-[60%] rounded-full bg-cyan blur-3xl opacity-40 mix-blend-multiply" style={{ animation: "float-y 6s ease-in-out infinite" }} />
        <div className="absolute bottom-[20%] right-[20%] w-[50%] h-[50%] rounded-full bg-magenta blur-3xl opacity-40 mix-blend-multiply" style={{ animation: "float-y 7s ease-in-out infinite 1s" }} />
      </div>

      <div className="absolute w-[80%] h-[80%] rounded-full glass border border-white/60 shadow-[inset_0_-10px_20px_rgba(0,0,0,0.05),inset_0_10px_20px_rgba(255,255,255,0.8)] pointer-events-none transition-transform duration-700" style={{ transform: hover ? "scale(1.05)" : "scale(1)" }}>
        <div className="absolute top-[10%] left-[15%] w-[30%] h-[20%] rounded-[100%] bg-white/80 blur-sm rotate-[-25deg]" />
      </div>
      
      <div className="relative z-10 w-16 h-16 rounded-full bg-white shadow-xl shadow-black/5 flex items-center justify-center border border-black/5 transition-transform duration-700" style={{ transform: hover ? "scale(1.1)" : "scale(1)" }}>
        <Sparkles size={24} className="text-black" />
      </div>

      <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 400 400" style={{ animation: "spin 30s linear infinite" }}>
        <circle cx="200" cy="200" r="180" fill="none" stroke="rgba(0,0,0,0.05)" strokeWidth="1" />
        <circle cx="20" cy="200" r="4" fill="#000" />
        <circle cx="380" cy="200" r="2" fill="#000" opacity="0.3" />
      </svg>
      <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 400 400" style={{ animation: "spin 20s linear infinite reverse" }}>
        <ellipse cx="200" cy="200" rx="160" ry="190" fill="none" stroke="rgba(0,0,0,0.03)" strokeWidth="1" transform="rotate(45 200 200)" />
        <circle cx="200" cy="10" r="3" fill="#007aff" />
      </svg>
    </div>
  );
}'''

# Replace AIOrb function
content = re.sub(r'function AIOrb\(\) \{.*?\n\}\n\n/\* ============ Reusable pieces ============ \*/', 
                 new_orb + '\n\n/* ============ Reusable pieces ============ */', 
                 content, flags=re.DOTALL)

# Add the cool Voice Command input to Hero
# Look for: <div className="mt-12 flex gap-6 items-center reveal" style={{ transitionDelay: "400ms" }}>
# And replace the gap-6 block with the new command bar block.

new_hero_addition = '''
          <div className="mt-12 flex flex-col md:flex-row gap-4 items-center w-full max-w-xl reveal" style={{ transitionDelay: "450ms" }}>
            <div className="flex-1 w-full bg-white rounded-full border border-black/10 px-6 py-4 flex items-center gap-4 shadow-xl shadow-black/5 hover:shadow-2xl transition-shadow cursor-text group overflow-hidden">
              <Mic className="text-black/30 group-hover:text-cyan transition-colors shrink-0" size={20} />
              <div className="relative flex-1 h-6 overflow-hidden">
                 <span className="absolute inset-y-0 left-0 flex items-center text-black/50 font-medium whitespace-nowrap overflow-hidden border-r-2 border-black/50 pr-1 animate-[typing_4s_steps(40,end)_infinite_alternate,blink_.75s_step-end_infinite]">"Friday, organize my desktop..."</span>
              </div>
            </div>
            <MagneticButton href="#download">
               Get Access
            </MagneticButton>
          </div>
'''

# Find the specific block to replace in Hero.
# In rewrite_unique.py I previously inserted:
# <div className="mt-12 flex gap-6 items-center reveal" style={{ transitionDelay: "400ms" }}>
content = re.sub(r'<div className="mt-12 flex gap-6 items-center reveal" style={{ transitionDelay: "400ms" }}>.*?</div>\s*</div>\s*</div>\s*<div className="relative w-full aspect-square reveal"',
                 new_hero_addition + '</div>\n\n        <div className="relative w-full aspect-square reveal"',
                 content, flags=re.DOTALL)

with open(filepath, 'w', encoding='utf-8') as f:
    f.write(content)

print("Replaced AIOrb and updated Hero")
