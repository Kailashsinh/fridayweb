import os
import re

filepath = r"c:\Users\Kailash Singh\Downloads\fridayofficals-main\fridayofficals-main\src\routes\index.tsx"
with open(filepath, 'r', encoding='utf-8') as f:
    content = f.read()

new_hero = '''function Hero() {
  return (
    <section id="top" className="relative min-h-[100vh] flex flex-col items-center justify-center pt-40 pb-20 overflow-hidden bg-[#fbfbfe]">
      {/* Massive subtle background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-tr from-cyan/15 to-magenta/15 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 text-center flex flex-col items-center">
        
        {/* Subtle Pill */}
        <div className="reveal inline-flex items-center gap-3 rounded-full border border-black/10 bg-white/50 backdrop-blur-md px-5 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-black/70 shadow-sm mb-10 hover:bg-white transition-colors cursor-default">
          <span className="w-2 h-2 rounded-full bg-cyan shadow-[0_0_10px_cyan] animate-pulse" />
          Windows 11 Integration Active
        </div>

        {/* Hero Typography */}
        <h1 className="text-[clamp(3.5rem,8vw,7.5rem)] font-display font-bold leading-[0.9] tracking-tighter text-black reveal" style={{ transitionDelay: "100ms" }}>
          The Operating System <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan via-electric to-magenta">for your AI.</span>
        </h1>
        
        <p className="mt-8 text-xl md:text-2xl text-black/60 font-medium max-w-2xl leading-relaxed reveal" style={{ transitionDelay: "200ms" }}>
          FRIDAY doesn't just chat. It sees your screen, controls your mouse, and completes complex workflows autonomously.
        </p>

        {/* Action Buttons */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-4 reveal" style={{ transitionDelay: "300ms" }}>
          <MagneticButton href="#download">
             Download for Windows <Download size={16} className="ml-1" />
          </MagneticButton>
          <MagneticButton variant="outline" href="#docs">
             <BookOpen size={16} /> Read the Docs
          </MagneticButton>
        </div>

      </div>

      {/* The Floating 3D Dashboard Visual */}
      <div className="relative w-full max-w-[1200px] mx-auto mt-24 reveal px-6" style={{ transitionDelay: "400ms", perspective: "2000px" }}>
         
         <div 
           className="relative w-full aspect-[16/10] md:aspect-[16/9] rounded-[2rem] glass-strong border border-white/80 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.15)] overflow-hidden transition-transform duration-1000 ease-out group"
           style={{ transform: "rotateX(12deg) rotateY(-8deg) translateZ(0px)" }}
         >
            {/* Window Controls */}
            <div className="absolute top-0 left-0 right-0 h-14 bg-white/60 border-b border-black/5 flex items-center px-6 gap-2 backdrop-blur-xl z-20">
              <div className="w-3 h-3 rounded-full bg-[#ff5f56] shadow-sm" />
              <div className="w-3 h-3 rounded-full bg-[#ffbd2e] shadow-sm" />
              <div className="w-3 h-3 rounded-full bg-[#27c93f] shadow-sm" />
              <div className="ml-4 text-xs font-mono font-bold text-black/40 uppercase tracking-widest">FRIDAY // Intelligence Core</div>
            </div>

            {/* Inner Content: Faux UI */}
            <div className="absolute inset-0 pt-14 bg-[#fbfbfe]/90 flex relative">
               
               {/* Sidebar */}
               <div className="w-72 border-r border-black/5 p-6 flex flex-col gap-6 hidden md:flex bg-white/30 backdrop-blur-md relative z-10">
                 <div className="space-y-3">
                   <div className="text-xs font-bold uppercase tracking-widest text-black/40 pl-2">Active Tasks</div>
                   <div className="w-full h-10 rounded-xl bg-black/5 border border-black/5 flex items-center px-4"><div className="w-1/2 h-2 rounded-full bg-black/20" /></div>
                   <div className="w-full h-10 rounded-xl bg-transparent flex items-center px-4"><div className="w-2/3 h-2 rounded-full bg-black/10" /></div>
                   <div className="w-full h-10 rounded-xl bg-transparent flex items-center px-4"><div className="w-1/3 h-2 rounded-full bg-black/10" /></div>
                 </div>
                 
                 <div className="mt-auto w-full rounded-2xl bg-gradient-to-br from-cyan/10 to-magenta/10 border border-white/60 shadow-lg p-5 flex flex-col gap-2 relative overflow-hidden group-hover:scale-[1.02] transition-transform">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-white/40 rounded-full blur-2xl" />
                    <div className="text-xs font-bold uppercase tracking-widest text-black/50">System Status</div>
                    <div className="flex items-center gap-2">
                       <span className="relative flex h-3 w-3">
                         <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan opacity-75"></span>
                         <span className="relative inline-flex rounded-full h-3 w-3 bg-cyan"></span>
                       </span>
                       <span className="text-lg font-black tracking-tight text-black/80">Online & Active</span>
                    </div>
                 </div>
               </div>
               
               {/* Main Area */}
               <div className="flex-1 p-6 md:p-12 flex flex-col justify-center relative overflow-hidden">
                  {/* Dynamic Abstract Background inside the window */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[conic-gradient(from_0deg,transparent,rgba(0,255,255,0.1),rgba(255,0,255,0.1),transparent)] blur-[60px] rounded-full pointer-events-none animate-spin-slow" style={{ animationDuration: "20s" }} />
                  
                  <div className="relative z-10 flex flex-col gap-6 w-full max-w-xl mx-auto">
                    {/* Faux Code/Terminal blocks */}
                    <div className="w-full h-20 rounded-2xl bg-white shadow-xl shadow-black/5 border border-black/5 flex items-center px-6 gap-5 group-hover:-translate-y-1 transition-transform">
                       <div className="w-10 h-10 rounded-full bg-cyan/10 grid place-items-center"><Terminal size={18} className="text-cyan"/></div>
                       <div className="flex flex-col gap-3 flex-1">
                          <div className="w-2/3 h-2.5 rounded-full bg-black/10" />
                          <div className="w-1/3 h-2.5 rounded-full bg-black/5" />
                       </div>
                    </div>
                    
                    <div className="w-[90%] h-20 rounded-2xl bg-white shadow-xl shadow-black/5 border border-black/5 flex items-center px-6 gap-5 ml-auto group-hover:-translate-y-1 transition-transform delay-75">
                       <div className="w-10 h-10 rounded-full bg-magenta/10 grid place-items-center"><AppWindow size={18} className="text-magenta"/></div>
                       <div className="flex flex-col gap-3 flex-1">
                          <div className="w-3/4 h-2.5 rounded-full bg-black/10" />
                          <div className="w-1/2 h-2.5 rounded-full bg-black/5" />
                       </div>
                    </div>

                    {/* The interactive prompt */}
                    <div className="mt-8 w-full h-20 rounded-full bg-black shadow-2xl flex items-center px-8 gap-4 border border-white/20 group-hover:scale-[1.02] transition-transform delay-150">
                      <Mic className="text-white/50" size={24} />
                      <div className="w-px h-8 bg-white/20 mx-2" />
                      <span className="text-white font-mono text-lg tracking-wide whitespace-nowrap overflow-hidden border-r-2 border-white/80 animate-[typing_4s_steps(40,end)_infinite_alternate,blink_.75s_step-end_infinite]">"Deploy the staging environment..."</span>
                    </div>
                  </div>
               </div>

            </div>
         </div>
      </div>
    </section>
  );
}'''

# Replace Hero function
content = re.sub(r'function Hero\(\) \{.*?\n\}\n/\* ============ Section 18: Creator ============ \*/', 
                 new_hero + '\n/* ============ Section 18: Creator ============ */', 
                 content, flags=re.DOTALL)

# Remove AIOrb function because we don't use it anymore
content = re.sub(r'/\* ============ AI Orb — premium centerpiece ============ \*/.*?function AIOrb\(\) \{.*?\n\}\n\n/\* ============ Reusable pieces ============ \*/',
                 '/* ============ Reusable pieces ============ */',
                 content, flags=re.DOTALL)

with open(filepath, 'w', encoding='utf-8') as f:
    f.write(content)

print("Replaced Hero with Premium Linear/Stripe 3D Dashboard aesthetic")
