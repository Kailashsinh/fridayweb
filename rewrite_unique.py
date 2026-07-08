import os
import re

filepath = r"c:\Users\Kailash Singh\Downloads\fridayofficals-main\fridayofficals-main\src\routes\index.tsx"
with open(filepath, 'r', encoding='utf-8') as f:
    content = f.read()

nav_new = '''function Nav() {
  const links = [
    ["Features", "#features"],
    ["Architecture", "#architecture"],
    ["Docs", "#docs"],
  ];
  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 p-6 pointer-events-none flex justify-between items-start">
        <a href="#top" className="pointer-events-auto flex flex-col group">
          <span className="font-display font-black text-4xl tracking-tighter leading-none text-black">FRIDAY</span>
          <span className="text-[10px] font-mono font-bold uppercase tracking-[0.3em] text-cyan mt-1 opacity-0 group-hover:opacity-100 transition-opacity">v1.0 Preview</span>
        </a>
        <a href="#download" className="pointer-events-auto group relative inline-flex h-12 items-center justify-center overflow-hidden rounded-full bg-black px-8 font-medium text-white transition-all hover:scale-105 shadow-xl shadow-black/20">
           <span className="absolute inset-0 flex h-full w-full justify-center [transform:skew(-12deg)_translateX(-150%)] group-hover:duration-1000 group-hover:[transform:skew(-12deg)_translateX(150%)]">
             <div className="relative h-full w-12 bg-white/20" />
           </span>
           <span className="text-sm tracking-widest uppercase">Get Access</span>
        </a>
      </nav>
      
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 pointer-events-auto">
        <div className="flex items-center gap-2 p-2 rounded-full glass-strong border border-black/10 shadow-2xl shadow-black/10">
          <div className="w-8 h-8 rounded-full bg-cyan/10 flex items-center justify-center animate-spin-slow">
            <Sparkles size={14} className="text-cyan" />
          </div>
          <div className="w-px h-6 bg-black/10 mx-2" />
          {links.map(([l, h]) => (
            <a key={l} href={h} className="px-4 py-2 text-xs font-semibold uppercase tracking-widest text-black/50 hover:text-black hover:bg-black/5 rounded-full transition-all">{l}</a>
          ))}
        </div>
      </div>
    </>
  );
}'''

hero_new = '''function Hero() {
  return (
    <section id="top" className="relative min-h-[100vh] flex items-center pt-32 pb-20 overflow-hidden bg-[#fbfbfe]">
      <div className="absolute top-0 right-0 w-[50vw] h-[100vh] bg-gradient-to-l from-cyan/[0.03] to-transparent pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 w-[600px] h-[600px] border-[1px] border-black/5 rounded-full pointer-events-none" />
      <div className="absolute -top-32 -right-32 w-[800px] h-[800px] border-[1px] border-black/5 rounded-full pointer-events-none" />
      
      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 lg:px-12 grid lg:grid-cols-[1.2fr_0.8fr] gap-12 items-center">
        <div className="flex flex-col relative z-20">
          <div className="overflow-hidden">
            <h1 className="text-[clamp(5rem,15vw,14rem)] font-display font-black leading-[0.8] tracking-tighter text-black uppercase reveal" style={{ transitionDelay: "100ms" }}>
              <span className="block hover:translate-x-4 transition-transform duration-500 cursor-default">Think.</span>
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan to-magenta hover:translate-x-4 transition-transform duration-500 cursor-default">Plan.</span>
              <span className="block hover:translate-x-4 transition-transform duration-500 cursor-default">Execute.</span>
            </h1>
          </div>
          
          <div className="mt-12 pl-4 border-l-4 border-cyan reveal" style={{ transitionDelay: "300ms" }}>
            <p className="text-xl md:text-2xl text-black/70 font-medium max-w-xl leading-relaxed">
              The first AI OS that doesn't just chat. It takes over your mouse, keyboard, and browser to achieve real-world goals.
            </p>
          </div>
          
          <div className="mt-12 flex gap-6 items-center reveal" style={{ transitionDelay: "400ms" }}>
            <div className="flex -space-x-4">
              <div className="w-12 h-12 rounded-full border-2 border-[#fbfbfe] bg-black/5 grid place-items-center"><Terminal size={16}/></div>
              <div className="w-12 h-12 rounded-full border-2 border-[#fbfbfe] bg-cyan/10 grid place-items-center text-cyan"><Globe size={16}/></div>
              <div className="w-12 h-12 rounded-full border-2 border-[#fbfbfe] bg-magenta/10 grid place-items-center text-magenta"><AppWindow size={16}/></div>
            </div>
            <div className="text-sm font-mono text-black/50 uppercase tracking-widest leading-tight">
              Universal<br/>Control Layer
            </div>
          </div>
        </div>

        <div className="relative w-full aspect-square reveal" style={{ transitionDelay: "500ms" }}>
          <div className="absolute inset-0 glass border border-black/10 rounded-[3rem] overflow-hidden group">
            <div className="absolute top-6 left-6 text-xs font-mono font-bold text-black/30">FIG. 1 — CORE</div>
            <div className="absolute bottom-6 right-6 text-xs font-mono font-bold text-black/30 rotate-90 origin-bottom-right">STATUS: ACTIVE</div>
            
            <div className="absolute inset-0 flex items-center justify-center scale-[1.2] group-hover:scale-[1.3] transition-transform duration-1000 ease-out">
               <AIOrb />
            </div>
            
            <div className="absolute top-1/2 left-0 right-0 h-px bg-black/[0.03]" />
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-black/[0.03]" />
          </div>
        </div>
      </div>
    </section>
  );
}'''

creator_new = '''function CreatorSection() {
  return (
    <section id="creator" className="relative py-32 overflow-hidden border-t border-black/5 bg-white">
      <div className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none opacity-[0.02]">
         <h2 className="text-[30vw] font-black font-display whitespace-nowrap">AUTHOR</h2>
      </div>
      
      <div className="relative z-10 mx-auto max-w-[1400px] px-6 lg:px-12">
        <div className="grid lg:grid-cols-[1fr_1.5fr] gap-16 items-start">
          <div className="reveal relative group">
             <div className="absolute inset-0 bg-cyan translate-x-4 translate-y-4 rounded-[2rem] transition-transform group-hover:translate-x-6 group-hover:translate-y-6" />
             <div className="relative w-full aspect-[3/4] rounded-[2rem] overflow-hidden border-2 border-black bg-[#fbfbfe]">
               <img src={kailashImage} alt="Kailashsinh Rajput" className="w-full h-full object-cover filter contrast-[1.1] grayscale hover:grayscale-0 transition-all duration-700" />
               <div className="absolute top-4 right-4 bg-black text-white text-[10px] uppercase font-mono font-bold px-3 py-1 rounded-full">Developer</div>
             </div>
          </div>
          
          <div className="pt-12 reveal">
            <div className="flex items-center gap-4 mb-8">
              <div className="h-px w-12 bg-black" />
              <span className="font-mono text-sm font-bold uppercase tracking-widest">Architect & Creator</span>
            </div>
            
            <h2 className="text-6xl md:text-8xl font-display font-black leading-[0.9] tracking-tighter">
              Kailashsinh<br/>Rajput.
            </h2>
            
            <p className="mt-10 text-2xl font-medium text-black/80 leading-snug max-w-2xl">
              "A true OS agent shouldn't just summarize documents. It should take the mouse, open the application, and do the work for you."
            </p>
            
            <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 border-t border-black/10 pt-12">
              <a href="https://github.com/Kailashsinh" className="group flex flex-col gap-2">
                <span className="text-xs font-mono text-black/40 group-hover:text-cyan transition-colors">01</span>
                <span className="font-bold text-lg border-b border-black/0 group-hover:border-black transition-all w-fit">GitHub</span>
              </a>
              <a href="https://www.linkedin.com/in/kailashsinh-rajput-b83147383/" className="group flex flex-col gap-2">
                <span className="text-xs font-mono text-black/40 group-hover:text-magenta transition-colors">02</span>
                <span className="font-bold text-lg border-b border-black/0 group-hover:border-black transition-all w-fit">LinkedIn</span>
              </a>
              <a href="mailto:kailashsinhrajput25@example.com" className="group flex flex-col gap-2">
                <span className="text-xs font-mono text-black/40 group-hover:text-cyan transition-colors">03</span>
                <span className="font-bold text-lg border-b border-black/0 group-hover:border-black transition-all w-fit">Email</span>
              </a>
              <a href="https://developer-kailashsinh.vercel.app" className="group flex flex-col gap-2">
                <span className="text-xs font-mono text-black/40 group-hover:text-magenta transition-colors">04</span>
                <span className="font-bold text-lg border-b border-black/0 group-hover:border-black transition-all w-fit">Portfolio</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}'''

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

print("Replaced Nav, Hero, and Creator sections with ultra-unique editorial design")
