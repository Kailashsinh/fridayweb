import os
import re

filepath = r"c:\Users\Kailash Singh\Downloads\fridayofficals-main\fridayofficals-main\src\routes\index.tsx"
with open(filepath, 'r', encoding='utf-8') as f:
    content = f.read()

nav_new = '''function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    ["Features", "#features"],
    ["Architecture", "#architecture"],
    ["Roadmap", "#roadmap"],
    ["Docs", "#docs"],
  ];
  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${scrolled ? "py-4" : "py-6"}`}>
      <div className="mx-auto max-w-5xl px-6">
        <div className={`flex items-center justify-between px-6 py-3 rounded-[2rem] transition-all duration-500 ${scrolled ? "glass-strong shadow-2xl shadow-black/[0.03]" : "bg-transparent"}`}>
          <a href="#top" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-cyan to-magenta shadow-lg shadow-cyan/20 flex items-center justify-center">
               <Sparkles className="text-white w-4 h-4" />
            </div>
            <span className="font-display font-bold tracking-tight text-lg">FRIDAY</span>
          </a>
          <div className="hidden md:flex items-center gap-8">
            {links.map(([l, h]) => (
              <a key={l} href={h} className="text-[13px] font-medium text-black/60 hover:text-black transition-colors">{l}</a>
            ))}
          </div>
          <a href="#download" className="rounded-full bg-black text-white px-5 py-2 text-[13px] font-semibold hover:scale-105 transition-transform duration-300 shadow-lg shadow-black/10">Get Early Access</a>
        </div>
      </div>
    </nav>
  );
}'''

hero_new = '''function Hero() {
  return (
    <section id="top" className="relative min-h-[100vh] flex flex-col items-center justify-center pt-32 pb-20 overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-tr from-cyan/[0.05] to-magenta/[0.05] blur-3xl rounded-full pointer-events-none" />
      
      <div className="relative z-10 w-full max-w-5xl px-6 flex flex-col items-center text-center">
        <div className="reveal">
          <SectionTag>v1.0 · Windows · Public Preview</SectionTag>
        </div>
        
        <h1 className="mt-8 text-[clamp(4rem,12vw,10rem)] font-display font-bold leading-[0.85] tracking-tighter text-black reveal" style={{ transitionDelay: "100ms" }}>
          FRIDAY
        </h1>
        <h2 className="mt-4 text-[clamp(1.5rem,4vw,2.5rem)] font-medium tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-black/80 to-black/40 reveal" style={{ transitionDelay: "200ms" }}>
          The operating system for your AI.
        </h2>
        
        <p className="mt-8 max-w-2xl text-lg text-black/60 leading-relaxed reveal" style={{ transitionDelay: "300ms" }}>
          Speak naturally. Command your desktop. Let FRIDAY open apps, automate workflows, and complete tasks with unprecedented speed and intelligence.
        </p>
        
        <div className="mt-12 flex flex-wrap items-center justify-center gap-4 reveal" style={{ transitionDelay: "400ms" }}>
          <MagneticButton href="#download">
             Download for Windows <Download size={16} className="ml-1" />
          </MagneticButton>
          <MagneticButton variant="ghost" href="#video">
             <Play size={16} /> Watch the Film
          </MagneticButton>
        </div>

        <div className="mt-20 relative w-full aspect-[21/9] rounded-[2.5rem] overflow-hidden glass-strong border border-black/[0.08] shadow-2xl shadow-black/[0.04] reveal" style={{ transitionDelay: "500ms" }}>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/5" />
          <div className="absolute top-6 left-6 right-6 bottom-0 rounded-t-2xl bg-white border border-black/10 shadow-2xl overflow-hidden flex flex-col">
            <div className="h-10 border-b border-black/5 flex items-center px-4 gap-2 bg-black/[0.02]">
              <div className="w-3 h-3 rounded-full bg-red-400" />
              <div className="w-3 h-3 rounded-full bg-amber-400" />
              <div className="w-3 h-3 rounded-full bg-green-400" />
              <div className="ml-4 text-xs font-medium text-black/40 font-mono">FRIDAY Intelligence Core</div>
            </div>
            <div className="flex-1 relative flex items-center justify-center bg-gradient-to-br from-[#fbfbfe] to-black/[0.02]">
               <div className="scale-75">
                 <AIOrb />
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}'''

creator_new = '''function CreatorSection() {
  return (
    <section id="creator" className="relative py-32 px-6 overflow-hidden">
      <div className="mx-auto max-w-6xl">
        <div className="relative rounded-[3rem] bg-black text-white p-10 md:p-20 overflow-hidden reveal shadow-2xl shadow-black/20">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-bl from-magenta/30 via-cyan/10 to-transparent blur-3xl opacity-50 pointer-events-none rounded-full translate-x-1/3 -translate-y-1/3" />
          
          <div className="relative z-10 grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs uppercase tracking-widest text-white/80 backdrop-blur-md border border-white/10">
                <Sparkles size={14} className="text-cyan" /> Meet the Developer
              </div>
              <h2 className="mt-8 text-5xl md:text-7xl font-display font-bold tracking-tight">
                Built by <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan to-magenta">Kailashsinh.</span>
              </h2>
              <p className="mt-6 text-lg text-white/60 leading-relaxed max-w-md">
                "I wanted an assistant that didn't just talk, but actually did the work. FRIDAY is the culmination of deep research into autonomous computer control, vision models, and human-computer interaction."
              </p>
              
              <div className="mt-10 flex flex-wrap gap-4">
                <a href="https://github.com/Kailashsinh" className="rounded-full bg-white text-black px-6 py-3 text-sm font-semibold hover:scale-105 transition-transform flex items-center gap-2">
                  <Github size={18} /> GitHub Profile
                </a>
                <a href="https://www.linkedin.com/in/kailashsinh-rajput-b83147383/" className="rounded-full bg-white/10 text-white border border-white/10 px-6 py-3 text-sm font-semibold hover:bg-white/20 transition-colors flex items-center gap-2">
                  <Linkedin size={18} /> Connect
                </a>
              </div>
            </div>
            
            <div className="order-1 lg:order-2 flex justify-center lg:justify-end relative">
               <div className="w-64 h-64 md:w-80 md:h-80 relative rounded-[2.5rem] overflow-hidden border border-white/20 shadow-2xl shadow-cyan/20">
                 <img src={kailashImage} alt="Kailashsinh Rajput" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 hover:scale-105" />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
                 <div className="absolute bottom-6 left-6 font-medium text-white/90">Kailashsinh Rajput</div>
                 <div className="absolute bottom-6 right-6 text-cyan"><Sparkles size={20}/></div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}'''


# Extract and replace
# Regex approach: match `function Nav() { ... }` up to `/* ============ Hero ============ */`
# Since React components are mostly balanced brackets, we can use simple regex if we're careful.
# But `split` based on comments is much safer because the codebase has explicit section markers!

content = re.sub(r'function Nav\(\) \{.*?\n\}\n\n/\* ============ Hero ============ \*/', 
                 nav_new + '\n\n/* ============ Hero ============ */', 
                 content, flags=re.DOTALL)

content = re.sub(r'function Hero\(\) \{.*?\n\}\n/\* ============ Section 18: Creator ============ \*/', 
                 hero_new + '\n/* ============ Section 18: Creator ============ */', 
                 content, flags=re.DOTALL)

content = re.sub(r'function CreatorSection\(\) \{.*?\n\}\n\n/\* ============ Section 1: Problem ============ \*/', 
                 creator_new + '\n\n/* ============ Section 1: Problem ============ */', 
                 content, flags=re.DOTALL)

with open(filepath, 'w', encoding='utf-8') as f:
    f.write(content)

print("Replaced Nav, Hero, and Creator sections")
