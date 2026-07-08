import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  Mic, Cpu, Eye, Brain, Terminal, Zap, Folder, AppWindow, Globe, Workflow,
  ListChecks, Bug, Activity, Clock, MemoryStick, ShieldCheck, Rocket, Download,
  Play, BookOpen, Github, Linkedin, Mail, Check, X, ArrowRight, Sparkles,
  Chrome, MonitorSmartphone, HardDrive, Layers, Puzzle, HelpCircle,
} from "lucide-react";
import kailashImage from "../kailashsingh.png";
import previewImage from "../lableai.png";
import "../global.css"


export const Route = createFileRoute("/")({
  component: FridayLanding,
  head: () => ({
    meta: [
      { title: "FRIDAY — Your Personal AI Operating System" },
      { name: "description", content: "Speak. Command. Done. FRIDAY is an AI operating system that controls your desktop, automates workflows, understands your screen, and completes real goals." },
      { property: "og:title", content: "FRIDAY — Your Personal AI Operating System" },
      { property: "og:description", content: "Speak. Command. Done. FRIDAY is an AI operating system that controls your desktop, automates workflows, understands your screen, and completes real goals." },
      { property: "og:image", content: previewImage },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "FRIDAY — Your Personal AI Operating System" },
      { name: "twitter:description", content: "Speak. Command. Done. FRIDAY is an AI operating system that controls your desktop, automates workflows, understands your screen, and completes real goals." },
      { name: "twitter:image", content: previewImage },
    ],
  }),
});

/* ============ Reveal on scroll ============ */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".reveal");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) {
          e.target.classList.add("reveal-in");
          io.unobserve(e.target);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -80px 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/* ============ Cursor spotlight ============ */
function Spotlight() {
  useEffect(() => {
    const el = document.querySelector<HTMLDivElement>(".spotlight");
    if (!el) return;
    const onMove = (e: MouseEvent) => {
      el.style.setProperty("--mx", `${e.clientX}px`);
      el.style.setProperty("--my", `${e.clientY}px`);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);
  return <div className="spotlight" aria-hidden />;
}

/* ============ Particles ============ */
function Particles({ count = 60 }: { count?: number }) {
  const dots = Array.from({ length: count });
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {dots.map((_, i) => {
        const size = Math.random() * 2 + 0.6;
        const left = Math.random() * 100;
        const top = Math.random() * 100;
        const delay = Math.random() * 8;
        const dur = 8 + Math.random() * 14;
        return (
          <span
            key={i}
            className="absolute rounded-full bg-black/70"
            style={{
              width: size, height: size, left: `${left}%`, top: `${top}%`,
              opacity: 0.15 + Math.random() * 0.5,
              boxShadow: "0 0 6px rgba(255,255,255,0.7)",
              animation: `float-y ${dur}s ease-in-out ${delay}s infinite`,
            }}
          />
        );
      })}
    </div>
  );
}

/* ============ Aurora + Grid backdrop ============ */
function AuroraBackdrop() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className="aurora-bg" />
      <div className="absolute inset-0 grid-bg opacity-40" />
      <Particles count={70} />
    </div>
  );
}

/* ============ Reusable pieces ============ */
function SectionTag({ children }: { children: ReactNode }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-xs uppercase tracking-[0.2em] text-black/70">
      <span className="w-1.5 h-1.5 rounded-full bg-cyan shadow-xl shadow-cyan/20" />
      {children}
    </div>
  );
}

function SectionHeader({ tag, title, sub }: { tag: string; title: ReactNode; sub?: string }) {
  return (
    <div className="max-w-3xl reveal">
      <SectionTag>{tag}</SectionTag>
      <h2 className="mt-5 text-4xl md:text-6xl font-semibold text-gradient leading-[1.05]">{title}</h2>
      {sub && <p className="mt-5 text-lg text-black/60 leading-relaxed">{sub}</p>}
    </div>
  );
}

function GlassCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    el.addEventListener("mousemove", onMove);
    return () => el.removeEventListener("mousemove", onMove);
  }, []);
  return (
    <div ref={ref} className={`glass-strong card-lift p-6 md:p-7 relative overflow-hidden group ${className}`}>
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ background: "radial-gradient(360px circle at var(--mx,50%) var(--my,50%), oklch(0.85 0.11 215 / 0.12), transparent 60%)" }} />
      <div className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-40 pointer-events-none" />
      {children}
    </div>
  );
}

function MagneticButton({ children, variant = "primary", href = "#" }: { children: ReactNode; variant?: "primary" | "ghost" | "outline"; href?: string }) {
  const base = "btn-magnetic inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-all duration-300";
  const styles = {
    primary: "bg-gradient-to-r from-cyan via-electric to-magenta text-white shadow-[0_0_30px_-6px_oklch(0.86_0.17_210/0.7)] hover:shadow-[0_0_50px_-6px_oklch(0.86_0.17_210/0.9)]",
    outline: "border border-black/20 text-black hover:bg-black/5 hover:border-black/40",
    ghost: "text-black/80 hover:text-black hover:bg-black/5",
  }[variant];
  return <a href={href} className={`${base} ${styles}`}>{children}</a>;
}

/* ============ Nav ============ */
function Nav() {
  const links = [
    ["Features", "#features"],
    ["Architecture", "#architecture"],
    ["Docs", "#docs"],
  ];
  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 p-4 md:p-6 pointer-events-none flex justify-between items-start">
        <a href="#top" className="pointer-events-auto flex flex-col group mt-1">
          <span className="font-display font-black text-2xl md:text-4xl tracking-tighter leading-none text-black">FRIDAY</span>
          <span className="text-[8px] md:text-[10px] font-mono font-bold uppercase tracking-[0.3em] text-cyan mt-1 opacity-0 group-hover:opacity-100 transition-opacity absolute top-full left-0 whitespace-nowrap">v1.0 Preview</span>
        </a>
        <a href="#download" className="pointer-events-auto group relative inline-flex h-10 md:h-12 items-center justify-center overflow-hidden rounded-full bg-black px-5 md:px-8 font-medium text-white transition-all hover:scale-105 shadow-xl shadow-black/20">
          <span className="absolute inset-0 flex h-full w-full justify-center [transform:skew(-12deg)_translateX(-150%)] group-hover:duration-1000 group-hover:[transform:skew(-12deg)_translateX(150%)]">
            <div className="relative h-full w-12 bg-white/20" />
          </span>
          <span className="text-xs md:text-sm tracking-widest uppercase">Available soon</span>
        </a>
      </nav>

      <div className="fixed bottom-4 md:bottom-8 left-1/2 -translate-x-1/2 z-50 pointer-events-auto w-[90%] md:w-auto max-w-[400px]">
        <div className="flex items-center justify-center gap-1 md:gap-2 p-1.5 md:p-2 rounded-full glass-strong border border-black/10 shadow-2xl shadow-black/10">
          <div className="w-6 h-6 md:w-8 md:h-8 shrink-0 rounded-full bg-cyan/10 flex items-center justify-center animate-spin-slow">
            <Sparkles className="text-cyan w-3 h-3 md:w-3.5 md:h-3.5" />
          </div>
          <div className="w-px h-4 md:h-6 bg-black/10 mx-1 md:mx-2" />
          {links.map(([l, h]) => (
            <a key={l} href={h} className="px-2 md:px-4 py-1.5 md:py-2 text-[9px] md:text-xs font-semibold uppercase tracking-wider md:tracking-widest text-black/50 hover:text-black hover:bg-black/5 rounded-full transition-all truncate text-center">{l}</a>
          ))}
        </div>
      </div>
    </>
  );
}

/* ============ Hero ============ */
function Hero() {
  return (
    <section id="top" className="relative min-h-[100vh] flex flex-col items-center justify-center pt-40 pb-20 overflow-hidden bg-[#fbfbfe]">
      {/* Massive subtle background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-tr from-cyan/15 to-magenta/15 blur-[120px] rounded-full pointer-events-none" />

      {/* Cinematic Editorial Header */}
      <div className="relative z-10 w-full max-w-[1300px] mx-auto px-6 md:px-12 mb-12 md:mb-20 flex flex-col lg:flex-row lg:items-end justify-between gap-12 lg:gap-24 text-left">

        {/* Massive Typography Lockup (Left) */}
        <div className="flex-1 relative group">
          {/* Abstract Ethereal Glow */}
          <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[400px] h-[400px] bg-gradient-to-r from-cyan/20 to-magenta/20 blur-[100px] rounded-full pointer-events-none opacity-50 group-hover:opacity-80 transition-opacity duration-1000" />

          <div className="relative z-10 flex items-center gap-4 mb-8 md:mb-12">
            <div className="h-[1px] w-12 md:w-20 bg-black/20" />
            <span className="text-[10px] font-mono font-bold tracking-[0.3em] uppercase text-black/50">FRIDAY // Autonomous Core</span>
          </div>

          <h1 className="relative z-10 text-[clamp(4.5rem,10vw,10rem)] font-display font-black leading-[0.8] tracking-[-0.04em] text-black">
            Think.<br />
            Plan.<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan via-electric to-magenta pb-4 pr-4">Execute.</span>
          </h1>
        </div>

        {/* Context & Action (Bottom Right) */}
        <div className="w-full lg:w-[420px] flex flex-col gap-8 lg:pb-6">
          <p className="text-lg md:text-xl text-black/60 font-medium leading-relaxed">
            An intelligence layer that doesn't just chat. It sees your screen, controls your mouse, and completes complex workflows with zero human intervention.
          </p>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <a href="#download" className="group relative overflow-hidden inline-flex items-center justify-center gap-2 rounded-full bg-black text-white px-8 py-4 text-sm font-semibold hover:scale-105 transition-all shadow-2xl shadow-black/20">
              <span className="absolute inset-0 flex h-full w-full justify-center [transform:skew(-12deg)_translateX(-150%)] group-hover:duration-1000 group-hover:[transform:skew(-12deg)_translateX(150%)]">
                <div className="relative h-full w-12 bg-white/20" />
              </span>
              Initialize FRIDAY OS <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>

            <a href="#demo" className="group inline-flex items-center justify-center gap-2 rounded-full bg-transparent border border-black/10 px-8 py-4 text-sm font-semibold text-black hover:bg-black/5 transition-colors">
              <Play size={16} className="text-black/50 group-hover:text-black transition-colors" /> Watch Film
            </a>
          </div>

          <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-black/40 mt-2">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan shadow-[0_0_8px_cyan] animate-pulse" />
            Windows 11 Native
          </div>
        </div>

      </div>

      {/* The Floating 3D Dashboard Visual */}
      <div className="relative w-full max-w-[1200px] mx-auto mt-16 md:mt-24 reveal px-4 sm:px-6" style={{ transitionDelay: "400ms", perspective: "2000px" }}>

        <div
          className="relative w-full aspect-[4/5] sm:aspect-[16/10] md:aspect-[16/9] rounded-[1.5rem] md:rounded-[2rem] glass-strong border border-white/80 shadow-[0_20px_60px_-10px_rgba(0,0,0,0.15)] md:shadow-[0_40px_100px_-20px_rgba(0,0,0,0.15)] overflow-hidden transition-transform duration-1000 ease-out group"
          style={{ transform: "rotateX(12deg) rotateY(-8deg) translateZ(0px)" }}
        >
          {/* Window Controls */}
          <div className="absolute top-0 left-0 right-0 h-10 md:h-14 bg-white/60 border-b border-black/5 flex items-center px-4 md:px-6 gap-2 backdrop-blur-xl z-20">
            <div className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-[#ff5f56] shadow-sm" />
            <div className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-[#ffbd2e] shadow-sm" />
            <div className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-[#27c93f] shadow-sm" />
            <div className="ml-2 md:ml-4 text-[10px] md:text-xs font-mono font-bold text-black/40 uppercase tracking-widest truncate">FRIDAY // Intelligence Core</div>
          </div>

          {/* Inner Content: Faux UI */}
          <div className="absolute inset-0 pt-10 md:pt-14 flex flex-col relative z-10">

            {/* Dashboard Body */}
            <div className="flex-1 flex relative overflow-hidden">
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
              <div className="flex-1 p-4 sm:p-6 md:p-12 flex flex-col justify-center relative overflow-hidden bg-white/20">
                {/* Subtle grid background */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.03)_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]" />

                {/* Dynamic Abstract Background inside the window */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] md:w-[800px] md:h-[800px] bg-[conic-gradient(from_0deg,transparent,rgba(0,255,255,0.1),rgba(255,0,255,0.1),transparent)] blur-[40px] md:blur-[60px] rounded-full pointer-events-none animate-spin-slow" style={{ animationDuration: "20s" }} />

                <div className="relative z-10 flex flex-col gap-4 md:gap-6 w-full max-w-xl mx-auto">
                  {/* Faux Code/Terminal blocks */}
                  <div className="w-full h-14 md:h-20 rounded-xl md:rounded-2xl bg-white shadow-xl shadow-black/5 border border-black/5 flex items-center px-4 md:px-6 gap-3 md:gap-5 group-hover:-translate-y-1 transition-transform">
                    <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-cyan/10 grid place-items-center"><Terminal className="text-cyan w-4 h-4 md:w-[18px] md:h-[18px]" /></div>
                    <div className="flex flex-col gap-2 md:gap-3 flex-1">
                      <div className="w-2/3 h-2 md:h-2.5 rounded-full bg-black/10" />
                      <div className="w-1/3 h-2 md:h-2.5 rounded-full bg-black/5" />
                    </div>
                  </div>

                  <div className="w-[95%] md:w-[90%] h-14 md:h-20 rounded-xl md:rounded-2xl bg-white shadow-xl shadow-black/5 border border-black/5 flex items-center px-4 md:px-6 gap-3 md:gap-5 ml-auto group-hover:-translate-y-1 transition-transform delay-75">
                    <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-magenta/10 grid place-items-center"><AppWindow className="text-magenta w-4 h-4 md:w-[18px] md:h-[18px]" /></div>
                    <div className="flex flex-col gap-2 md:gap-3 flex-1">
                      <div className="w-3/4 h-2 md:h-2.5 rounded-full bg-black/10" />
                      <div className="w-1/2 h-2 md:h-2.5 rounded-full bg-black/5" />
                    </div>
                  </div>

                  {/* The interactive prompt */}
                  <div className="mt-4 md:mt-8 w-full h-14 md:h-20 rounded-full bg-black shadow-2xl flex items-center px-5 md:px-8 gap-3 md:gap-4 border border-white/20 group-hover:scale-[1.02] transition-transform delay-150">
                    <Mic className="text-white/50 w-5 h-5 md:w-6 md:h-6 shrink-0" />
                    <div className="w-px h-6 md:h-8 bg-white/20 mx-0 md:mx-2 shrink-0" />
                    <span className="text-white font-mono text-sm md:text-lg tracking-wide whitespace-nowrap overflow-hidden border-r-2 border-white/80 animate-[typing_4s_steps(40,end)_infinite_alternate,blink_.75s_step-end_infinite]">"Deploy staging..."</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Dashboard Footer (Fixes the empty white space) */}
            <div className="h-10 md:h-12 border-t border-black/5 bg-white/60 backdrop-blur-xl flex items-center px-4 md:px-6 gap-4 text-[9px] md:text-[10px] font-mono text-black/50 z-20">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-cyan animate-pulse shadow-[0_0_8px_cyan]" />
                <span className="font-bold tracking-widest text-black/70 uppercase">Sys_Thread: Active</span>
              </div>
              <div className="w-px h-4 bg-black/10 hidden sm:block" />
              <div className="hidden sm:flex flex-1 items-center gap-2">
                <span className="font-bold text-magenta">LOG //</span>
                <span className="truncate">Evaluating DOM tree... [OK] -&gt; Hooking input streams... [OK]</span>
              </div>
              <div className="ml-auto flex items-end gap-[3px] h-4">
                {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
                  <div key={i} className="w-1 bg-black/20 rounded-sm" style={{ height: `${Math.max(30, Math.random() * 100)}%`, animation: `pulse 1.5s infinite ${Math.random()}s` }} />
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
/* ============ Section 18: Creator ============ */
function CreatorSection() {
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
              <div className="absolute top-4 right-4 bg-black text-white text-[10px] uppercase font-mono font-bold px-3 py-1 rounded-full">AI Engineer</div>
            </div>
          </div>

          <div className="pt-12 reveal">
            <div className="flex items-center gap-4 mb-8">
              <div className="h-px w-12 bg-black" />
              <span className="font-mono text-sm font-bold uppercase tracking-widest">Architect & Creator</span>
            </div>

            <h2 className="text-6xl md:text-8xl font-display font-black leading-[0.9] tracking-tighter">
              Kailashsinh<br />Rajput.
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
}

/* ============ Section 1: Problem ============ */
function ProblemSection() {
  const items = [
    { icon: MemoryStick, title: "No Memory", desc: "Every conversation starts from zero. Nothing about you, your projects, or your workflow persists." },
    { icon: Workflow, title: "No Automation", desc: "Assistants suggest steps but never execute them. You do the work while they narrate it." },
    { icon: MonitorSmartphone, title: "No Desktop Control", desc: "They live inside a chat window. They can't open apps, click buttons, or move files." },
    { icon: Brain, title: "No Context", desc: "They don't know what's on your screen, what app you're in, or what you're trying to accomplish." },
    { icon: Eye, title: "No Vision", desc: "They cannot see. UI, layouts, screenshots, and visual state are invisible to them." },
    { icon: ListChecks, title: "No Goal Completion", desc: "They generate text. They don't plan multi-step tasks and drive them to completion." },
  ];
  return (
    <section className="relative py-32 px-6">
      <div className="mx-auto max-w-7xl">
        <SectionHeader tag="The Problem" title={<>Today's assistants <br />stop at conversation.</>} sub="ChatGPT, Copilot, Alexa, Siri — brilliant at language, blind to your computer. They talk. FRIDAY acts." />
        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map(({ icon: Icon, title, desc }, i) => (
            <div key={title} className="reveal" style={{ transitionDelay: `${i * 60}ms` }}>
              <GlassCard>
                <Icon className="text-cyan" size={26} />
                <h3 className="mt-4 text-xl font-semibold">{title}</h3>
                <p className="mt-2 text-sm text-black/60 leading-relaxed">{desc}</p>
              </GlassCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============ Section 2: Why Friday ============ */
function WhyFridaySection() {
  return (
    <section id="vision" className="relative py-32 px-6 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="aurora-bg opacity-60" />
      </div>
      <div className="relative mx-auto max-w-6xl text-center">
        <div className="reveal">
          <SectionTag>Why FRIDAY</SectionTag>
          <h2 className="mt-6 text-5xl md:text-7xl font-semibold text-gradient leading-[1.02]">
            Meet your <br />AI Operating System.
          </h2>
        </div>
        <div className="mt-16 grid md:grid-cols-5 gap-5 text-left">
          {[
            ["Not a chatbot.", "FRIDAY is a system layer that lives above your OS, orchestrating every application on your behalf."],
            ["Controls your computer.", "Native Windows control: launch, click, type, switch, inspect, and close applications autonomously."],
            ["Completes goals.", "It doesn't stop at answers. FRIDAY plans, executes, verifies, and reports until the goal is done."],
            ["Plans tasks.", "A dedicated planner decomposes intent into a queue of atomic, retryable, human-legible steps."],
            ["Feels human.", "Conversation, voice, memory, personality — FRIDAY interacts like a colleague, not a command line."],
          ].map(([t, d], i) => (
            <div key={t} className="reveal" style={{ transitionDelay: `${i * 80}ms` }}>
              <GlassCard>
                <div className="text-3xl font-display text-black/30">0{i + 1}</div>
                <h3 className="mt-3 text-lg font-semibold">{t}</h3>
                <p className="mt-2 text-sm text-black/60">{d}</p>
              </GlassCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============ Section 3: Architecture ============ */
function ArchitectureSection() {
  const blocks = [
    { title: "User", detail: "Natural voice or text input. Goals are stated the way you'd say them to a person." },
    { title: "Voice Recognition", detail: "Low-latency streaming ASR with wake-word, noise suppression, and hybrid local/cloud fallback." },
    { title: "Intent Router", detail: "Sub-second classifier routes intents to the right agent path with a knowledge cache warm start." },
    { title: "Task Planner", detail: "Decomposes goals into an ordered, dependency-aware plan of atomic actions." },
    { title: "Execution Queue", detail: "Prioritized, cancellable queue with timeouts, retries, and visible progress." },
    { title: "Execution Engine", detail: "Orchestrates agents, waits on system state, and heals broken UI transitions." },
    { title: "Specialized Agents", detail: "File System, App Control, Browser, Vision, Memory — each an expert in one surface." },
    { title: "Windows", detail: "The final surface. FRIDAY touches Win32, UIA, PowerShell, and the browser to make things happen." },
  ];
  const [active, setActive] = useState(0);
  return (
    <section id="architecture" className="relative py-32 px-6">
      <div className="mx-auto max-w-7xl">
        <SectionHeader tag="Architecture" title={<>Every command travels the same pipeline.</>} sub="Interactive. Click any node to inspect it." />
        <div className="mt-16 grid lg:grid-cols-[1fr_1.2fr] gap-10">
          <div className="space-y-2 reveal">
            {blocks.map((b, i) => (
              <button
                key={b.title}
                onClick={() => setActive(i)}
                className={`group w-full text-left flex items-center gap-4 rounded-2xl border px-5 py-4 transition-all
                  ${active === i ? "border-cyan/60 bg-black/5 shadow-xl shadow-cyan/20" : "border-black/5 hover:border-black/25 hover:bg-black/[0.03]"}`}
              >
                <span className="font-mono text-xs text-black/40 w-6">0{i + 1}</span>
                <span className="font-medium">{b.title}</span>
                <ArrowRight className={`ml-auto opacity-0 group-hover:opacity-60 transition ${active === i ? "opacity-80" : ""}`} size={16} />
              </button>
            ))}
          </div>
          <GlassCard className="reveal">
            <SectionTag>Node · 0{active + 1}</SectionTag>
            <h3 className="mt-4 text-3xl font-semibold text-gradient">{blocks[active].title}</h3>
            <p className="mt-4 text-black/70 leading-relaxed">{blocks[active].detail}</p>
            <div className="mt-6 grid grid-cols-3 gap-3 text-xs font-mono text-black/60">
              <div className="rounded-lg border border-black/5 p-3">latency<br /><span className="text-cyan text-base">&lt; 40ms</span></div>
              <div className="rounded-lg border border-black/5 p-3">retryable<br /><span className="text-cyan text-base">yes</span></div>
              <div className="rounded-lg border border-black/5 p-3">observable<br /><span className="text-cyan text-base">100%</span></div>
            </div>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}

/* ============ Section 4: Features ============ */
function FeaturesSection() {
  const features = [
    { i: Mic, t: "Voice Assistant", d: "Streaming voice in, expressive voice out. Interruptible, natural, low-latency." },
    { i: Sparkles, t: "Universal Smart Open", d: "One command opens the right file, folder, app, PDF, image or URL — fuzzy, typo-proof." },
    { i: Folder, t: "File System Agent", d: "Read, move, rename, search, tag and organize across your drives with intent-level commands." },
    { i: AppWindow, t: "Application Control", d: "Launch, click, type, switch, inspect and close any Windows app via UIA + Win32." },
    { i: Chrome, t: "Browser Automation", d: "Runs real browser sessions to book, buy, fill forms, and orchestrate multi-tab workflows." },
    { i: Eye, t: "Computer Vision", d: "Screenshot + OCR + button detection give FRIDAY human eyes on your screen." },
    { i: Brain, t: "Memory System", d: "Session, project and persistent memory that learns preferences and past workflows." },
    { i: ListChecks, t: "Execution Queue", d: "Every action is a first-class item — prioritized, retryable, observable, cancellable." },
    { i: Terminal, t: "Developer Mode", d: "Live trace of intent → plan → actions. Inspect, replay, and script anything." },
    { i: Activity, t: "Performance Logger", d: "Every step is timed. Regressions surface immediately, not weeks later." },
    { i: Workflow, t: "Task Planning", d: "Multi-step, dependency-aware planning with checkpoint verification." },
    { i: ShieldCheck, t: "Self-Healing UI", d: "When a window vanishes or a button moves, FRIDAY re-locates and continues." },
    { i: Clock, t: "Wait Engine", d: "Smart waits on process, window, DOM and network state — no brittle sleeps." },
    { i: Zap, t: "Background Tasks", d: "Long-running jobs run headless with progress, cancel, and notifications." },
  ];
  return (
    <section id="features" className="relative py-32 px-6">
      <div className="mx-auto max-w-7xl">
        <SectionHeader tag="Feature Showcase" title={<>Fourteen systems. One assistant.</>} sub="FRIDAY is composed of specialized subsystems, engineered together as an operating layer." />
        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {features.map(({ i: Icon, t, d }, idx) => (
            <div key={t} className="reveal" style={{ transitionDelay: `${(idx % 8) * 40}ms` }}>
              <GlassCard>
                <div className="w-11 h-11 rounded-xl grid place-items-center bg-black/5 border border-black/5">
                  <Icon className="text-cyan" size={20} />
                </div>
                <h3 className="mt-5 text-lg font-semibold">{t}</h3>
                <p className="mt-2 text-sm text-black/60 leading-relaxed">{d}</p>
              </GlassCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============ Section 5: Universal Smart Open Demo ============ */
function SmartOpenSection() {
  const [step, setStep] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setStep((s) => (s + 1) % 4), 1800);
    return () => clearInterval(id);
  }, []);
  return (
    <section className="relative py-32 px-6">
      <div className="mx-auto max-w-7xl grid lg:grid-cols-2 gap-14 items-center">
        <div>
          <SectionHeader tag="Universal Smart Open" title={<>One command. <br />The right thing opens.</>} sub="FRIDAY resolves your intent across files, folders, apps, PDFs, images and URLs — typo-proof and priority ranked." />
          <div className="mt-8 flex flex-wrap gap-2 text-xs text-black/60">
            {["Typos", "CAPITALS", "hyphens", "spaces", "fuzzy match", "priority rank", "files", "folders", "apps", "PDFs", "images", "websites"].map((c) => (
              <span key={c} className="rounded-full border border-black/5 px-3 py-1">{c}</span>
            ))}
          </div>
        </div>
        <div className="reveal">
          <GlassCard className="!p-0">
            <div className="flex items-center gap-2 px-5 py-3 border-b border-black/5">
              <span className="w-2.5 h-2.5 rounded-full bg-red-400/70" />
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-400/70" />
              <span className="w-2.5 h-2.5 rounded-full bg-green-400/70" />
              <span className="ml-3 font-mono text-xs text-black/40">friday · smart-open</span>
            </div>
            <div className="p-6 font-mono text-sm space-y-3">
              <div className="text-black/50">&gt; user</div>
              <div className="text-black text-lg">open python folder</div>
              <div className="text-black/50 mt-4">&gt; friday</div>
              <div className={`transition-opacity ${step >= 0 ? "opacity-100" : "opacity-30"}`}>
                <span className="text-cyan">◆</span> parsing intent…
              </div>
              <div className={`transition-opacity ${step >= 1 ? "opacity-100" : "opacity-30"}`}>
                <span className="text-cyan">◆</span> fuzzy scanning drives…
              </div>
              <div className={`transition-opacity ${step >= 2 ? "opacity-100" : "opacity-30"}`}>
                <span className="text-cyan">◆</span> found: <span className="text-black">C:/Users/you/Desktop/Python</span> <span className="text-black/40">(rank 0.97)</span>
              </div>
              <div className={`transition-all duration-500 ${step >= 3 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"}`}>
                <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-cyan text-black px-4 py-1.5 text-xs font-semibold">
                  <Check size={14} /> opened folder
                </div>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}

/* ============ Section 6: Task Planning ============ */
function TaskPlanningSection() {
  const steps = [
    { t: "Launch", d: "notepad.exe" },
    { t: "Wait", d: "window: Untitled — Notepad" },
    { t: "Focus", d: "editor area" },
    { t: "Type", d: '"I am learning AI"' },
    { t: "Save", d: "Ctrl+S → learning.txt" },
    { t: "Verify", d: "file exists · length ok" },
    { t: "Done", d: "report to user" },
  ];
  return (
    <section className="relative py-32 px-6">
      <div className="mx-auto max-w-7xl">
        <SectionHeader tag="Task Planning" title={<>Goals become plans. Plans become actions.</>} sub={`User: "Open Notepad and write I am learning AI." FRIDAY builds and executes the queue.`} />
        <div className="mt-14 reveal">
          <div className="relative rounded-3xl glass-strong p-6 md:p-10 overflow-hidden">
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan/60 to-transparent" />
            <div className="grid md:grid-cols-7 gap-4">
              {steps.map((s, i) => (
                <div key={s.t} className="relative">
                  <div className="rounded-2xl border border-black/5 bg-black/[0.03] p-4 hover:border-cyan/50 transition">
                    <div className="text-xs font-mono text-black/40">step 0{i + 1}</div>
                    <div className="mt-1 text-lg font-semibold">{s.t}</div>
                    <div className="mt-1 text-xs text-black/60 font-mono break-all">{s.d}</div>
                  </div>
                  {i < steps.length - 1 && (
                    <div className="hidden md:block absolute top-1/2 -right-3 w-4 h-px bg-gradient-to-r from-cyan to-transparent" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============ Section 7: App Control ============ */
function AppControlSection() {
  const examples = [
    { t: "Open VS Code", d: "Launch or focus running instance." },
    { t: "Click Button", d: "UIA-resolved semantic click, not pixel coords." },
    { t: "Type Text", d: "Focus-aware injection with modifiers." },
    { t: "Switch Window", d: "Z-order aware, restores from minimized." },
    { t: "Close Application", d: "Graceful WM_CLOSE with fallback." },
    { t: "Inspect UI", d: "Enumerate window tree for reasoning." },
  ];
  return (
    <section className="relative py-32 px-6">
      <div className="mx-auto max-w-7xl grid lg:grid-cols-2 gap-14 items-center">
        <div>
          <SectionHeader tag="Application Control" title={<>Real hands on the desktop.</>} sub="FRIDAY manipulates native Windows applications the same way you do — but with an API." />
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          {examples.map((e, i) => (
            <div key={e.t} className="reveal" style={{ transitionDelay: `${i * 60}ms` }}>
              <GlassCard>
                <div className="flex items-center gap-2 text-cyan"><AppWindow size={18} /><span className="text-xs font-mono uppercase tracking-wider">action</span></div>
                <h4 className="mt-2 text-lg font-semibold">{e.t}</h4>
                <p className="text-sm text-black/60 mt-1">{e.d}</p>
              </GlassCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============ Section 8: Vision ============ */
function VisionSection() {
  const rows = [
    { t: "Screenshot Capture", d: "Full desktop or region — high frequency, low overhead." },
    { t: "OCR", d: "Multi-language text extraction with layout hints." },
    { t: "Button Detection", d: "Vision model finds interactive elements even without UIA." },
    { t: "Layout Understanding", d: "Groups, containers, hierarchy — FRIDAY reads UI like a person." },
    { t: "Context Awareness", d: "Knows which app is focused, what's changed, what's next." },
    { t: "Future Vision", d: "Continuous video understanding and predictive UI." },
  ];
  return (
    <section className="relative py-32 px-6 overflow-hidden">
      <div className="mx-auto max-w-7xl grid lg:grid-cols-2 gap-14 items-center">
        <div className="relative reveal">
          <div className="relative aspect-square rounded-3xl glass-strong overflow-hidden">
            <div className="absolute inset-0 grid-bg opacity-60" />
            <div className="absolute inset-0 aurora-bg opacity-70" />
            <div className="absolute inset-6 rounded-2xl border border-cyan/40" />
            <div className="absolute inset-14 rounded-xl border border-magenta/30" />
            <div className="absolute inset-24 rounded-lg border border-black/20" />
            <div className="absolute left-0 right-0 h-24 bg-gradient-to-b from-cyan/40 to-transparent"
              style={{ animation: "scan-line 3s linear infinite" }} />
            <div className="absolute bottom-6 left-6 right-6 flex justify-between font-mono text-xs text-black/60">
              <span>cv.detect() → 42 elements</span>
              <span className="text-cyan">● live</span>
            </div>
          </div>
        </div>
        <div>
          <SectionHeader tag="Vision System" title={<>FRIDAY sees what you see.</>} sub="A dedicated visual pipeline gives the assistant literal eyes on your screen." />
          <div className="mt-8 grid gap-3">
            {rows.map((r, i) => (
              <div key={r.t} className="reveal glass p-4 flex items-start gap-4" style={{ transitionDelay: `${i * 50}ms` }}>
                <Eye className="text-cyan mt-1 shrink-0" size={18} />
                <div><div className="font-semibold">{r.t}</div><div className="text-sm text-black/60">{r.d}</div></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============ Section 9: Performance ============ */
function PerformanceSection() {
  const bars = [
    { l: "Intent Routing", v: 92, s: "38 ms" },
    { l: "Knowledge Cache Hit", v: 87, s: "0.9 ms" },
    { l: "Plan Generation", v: 74, s: "210 ms" },
    { l: "First Action", v: 81, s: "160 ms" },
    { l: "Vision Frame", v: 68, s: "48 ms" },
    { l: "Local LLM (draft)", v: 60, s: "310 ms" },
  ];
  const metrics = [
    ["Sub-second Routing", "38 ms"],
    ["Knowledge Cache", "≥ 92% hit"],
    ["Parallel Processing", "8 workers"],
    ["Execution Queue", "streamed"],
    ["Hybrid AI", "local ↔ cloud"],
    ["Performance Logger", "per step"],
  ];
  return (
    <section className="relative py-32 px-6">
      <div className="mx-auto max-w-7xl">
        <SectionHeader tag="Performance" title={<>Engineered for sub-second response.</>} sub="Every action is timed. Every regression is caught. Every step is observable." />
        <div className="mt-14 grid lg:grid-cols-2 gap-6">
          <GlassCard className="reveal">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs font-mono text-black/40 uppercase">live · pipeline</div>
                <h3 className="text-xl font-semibold mt-1">Response distribution</h3>
              </div>
              <div className="text-cyan text-2xl font-mono">◐</div>
            </div>
            <div className="mt-6 space-y-4">
              {bars.map((b) => (
                <div key={b.l}>
                  <div className="flex justify-between text-xs text-black/60"><span>{b.l}</span><span className="font-mono">{b.s}</span></div>
                  <div className="mt-1 h-2 rounded-full bg-black/5 overflow-hidden">
                    <div className="h-full rounded-full bg-gradient-to-r from-cyan via-electric to-magenta"
                      style={{ width: `${b.v}%`, boxShadow: "0 0 16px oklch(0.86 0.17 210 / 0.6)" }} />
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
          <div className="grid grid-cols-2 gap-4 reveal">
            {metrics.map(([l, v]) => (
              <div key={l} className="glass p-5">
                <div className="text-xs font-mono text-black/40 uppercase">{l}</div>
                <div className="mt-2 text-2xl font-display text-gradient">{v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============ Section 10: Memory ============ */
function MemorySection() {
  const nodes = Array.from({ length: 14 });
  return (
    <section className="relative py-32 px-6">
      <div className="mx-auto max-w-7xl grid lg:grid-cols-2 gap-14 items-center">
        <div className="reveal relative aspect-square">
          <div className="absolute inset-0">
            {nodes.map((_, i) => {
              const angle = (i / nodes.length) * Math.PI * 2;
              const r = 42 + (i % 3) * 6;
              const x = 50 + Math.cos(angle) * r;
              const y = 50 + Math.sin(angle) * r;
              return (
                <div key={i} className="absolute w-3 h-3 rounded-full bg-cyan/80 shadow-xl shadow-cyan/20"
                  style={{
                    left: `${x}%`, top: `${y}%`, transform: "translate(-50%,-50%)",
                    animation: `float-y ${5 + i % 4}s ease-in-out ${i * 0.2}s infinite`
                  }} />
              );
            })}
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100">
              <defs>
                <linearGradient id="ln" x1="0" x2="1"><stop offset="0" stopColor="#22d3ee" stopOpacity="0.5" /><stop offset="1" stopColor="#a78bfa" stopOpacity="0.2" /></linearGradient>
              </defs>
              {nodes.map((_, i) => {
                const a = (i / nodes.length) * Math.PI * 2;
                const r = 42 + (i % 3) * 6;
                const x = 50 + Math.cos(a) * r;
                const y = 50 + Math.sin(a) * r;
                return <line key={i} x1="50" y1="50" x2={x} y2={y} stroke="url(#ln)" strokeWidth="0.3" />;
              })}
              <circle cx="50" cy="50" r="4" fill="#22d3ee" />
            </svg>
          </div>
        </div>
        <div>
          <SectionHeader tag="Memory" title={<>A brain that remembers you.</>} sub="Five memory layers work in concert to make FRIDAY feel less like a tool and more like a colleague." />
          <div className="mt-8 grid gap-3">
            {[
              ["Session Memory", "In-flight context for the current conversation."],
              ["Persistent Memory", "Long-term storage of facts, preferences, and identities."],
              ["Future Learning", "Fine-tuned pattern recognition of your workflows."],
              ["Project Memory", "Scoped context per project or workspace."],
              ["Preference Memory", "Style, tone, defaults, and shortcuts you prefer."],
            ].map(([t, d]) => (
              <div key={t} className="glass p-4 flex gap-4"><Brain className="text-cyan shrink-0 mt-1" size={18} /><div><div className="font-semibold">{t}</div><div className="text-sm text-black/60">{d}</div></div></div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============ Section 11: Browser Agent ============ */
function BrowserAgentSection() {
  const flows = [
    "Food Ordering", "Amazon Shopping", "Software Installation",
    "Flight Booking", "Hotel Booking", "Login & Auto Fill", "Secure Payment Confirmation",
  ];
  return (
    <section className="relative py-32 px-6">
      <div className="mx-auto max-w-7xl">
        <SectionHeader tag="Browser Agent" title={<>The web, on autopilot.</>} sub="FRIDAY drives real browser sessions to complete real-world tasks — verifiably, and with your consent on payment." />
        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {flows.map((f, i) => (
            <div key={f} className="reveal" style={{ transitionDelay: `${i * 50}ms` }}>
              <GlassCard>
                <div className="flex items-center gap-2 text-xs font-mono text-cyan uppercase"><Globe size={14} /> flow</div>
                <div className="mt-2 text-xl font-semibold">{f}</div>
                <div className="mt-4 space-y-1.5 text-xs font-mono text-black/60">
                  <div><span className="text-cyan">→</span> open target</div>
                  <div><span className="text-cyan">→</span> authenticate if needed</div>
                  <div><span className="text-cyan">→</span> fill · select · submit</div>
                  <div><span className="text-cyan">→</span> await confirmation</div>
                </div>
              </GlassCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============ Section 12: Comparison ============ */
function ComparisonSection() {
  const cols = ["FRIDAY", "ChatGPT", "Copilot", "Alexa", "Siri", "Google", "Nova"];
  const rows: [string, boolean[]][] = [
    ["Voice", [true, true, true, true, true, true, true]],
    ["Desktop Control", [true, false, false, false, false, false, false]],
    ["Browser Automation", [true, false, false, false, false, false, false]],
    ["Memory", [true, true, false, false, false, false, false]],
    ["Vision", [true, true, true, false, false, false, false]],
    ["File System", [true, false, false, false, false, false, false]],
    ["Planning", [true, false, false, false, false, false, false]],
    ["Automation", [true, false, false, false, false, false, false]],
    ["Local AI", [true, false, false, false, false, false, false]],
    ["Task Queue", [true, false, false, false, false, false, false]],
    ["Human Workflow", [true, false, false, false, false, false, false]],
  ];
  return (
    <section className="relative py-32 px-6">
      <div className="mx-auto max-w-7xl">
        <SectionHeader tag="Comparison" title={<>Others chat. FRIDAY completes.</>} />
        <div className="mt-12 reveal overflow-x-auto">
          <div className="min-w-[820px] glass-strong">
            <div className="grid grid-cols-8 border-b border-black/5">
              <div className="p-4 text-xs uppercase tracking-widest text-black/50">Capability</div>
              {cols.map((c) => (
                <div key={c} className={`p-4 text-center font-semibold ${c === "FRIDAY" ? "text-gradient" : "text-black/60"}`}>{c}</div>
              ))}
            </div>
            {rows.map(([label, vals]) => (
              <div key={label} className="grid grid-cols-8 border-b border-black/5 hover:bg-black/[0.02]">
                <div className="p-4 text-sm text-black/70">{label}</div>
                {vals.map((v, i) => (
                  <div key={i} className={`p-4 flex justify-center ${i === 0 ? "bg-cyan/5" : ""}`}>
                    {v ? <Check className={i === 0 ? "text-cyan" : "text-black/50"} size={18} /> : <X className="text-black/20" size={16} />}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============ Section 13: Roadmap ============ */
function RoadmapSection() {
  const items = [
    ["Windows AI", "Native control layer for Windows 10/11", "shipped"],
    ["Browser Agent", "Multi-tab automation and payment flows", "shipping"],
    ["Computer Vision", "Screen understanding at production quality", "next"],
    ["Background Tasks", "Long-running headless jobs with progress", "next"],
    ["Learning Engine", "Personal fine-tuning on your workflows", "planned"],
    ["Plugin Store", "Third-party agents and skills", "planned"],
    ["Local LLM", "Fully offline reasoning tier", "planned"],
    ["AI Operating System", "Cross-device coordination layer", "vision"],
  ];
  const badge: Record<string, string> = {
    shipped: "bg-cyan/20 text-cyan border-cyan/40",
    shipping: "bg-electric/20 text-electric border-electric/40",
    next: "bg-violet/20 text-violet border-violet/40",
    planned: "bg-black/10 text-black/70 border-black/20",
    vision: "bg-magenta/20 text-magenta border-magenta/40",
  };
  return (
    <section id="roadmap" className="relative py-32 px-6">
      <div className="mx-auto max-w-5xl">
        <SectionHeader tag="Roadmap" title={<>The path to a real AI OS.</>} />
        <div className="mt-14 relative">
          <div className="absolute left-4 md:left-6 top-0 bottom-0 w-px bg-gradient-to-b from-cyan via-violet to-magenta opacity-50" />
          <div className="space-y-6">
            {items.map(([t, d, s], i) => (
              <div key={t} className="reveal pl-14 md:pl-20 relative" style={{ transitionDelay: `${i * 60}ms` }}>
                <div className="absolute left-2 md:left-4 top-4 w-4 h-4 rounded-full bg-black border-2 border-cyan shadow-xl shadow-cyan/20" />
                <div className="glass p-5">
                  <div className="flex items-center gap-3 flex-wrap">
                    <h3 className="text-xl font-semibold">{t}</h3>
                    <span className={`text-[10px] uppercase tracking-widest border rounded-full px-2 py-0.5 ${badge[s as string]}`}>{s}</span>
                  </div>
                  <p className="mt-1 text-sm text-black/60">{d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============ Section 14: Screenshots ============ */
function ScreenshotsSection() {
  const shots = [
    "Voice command overlay",
    "Execution queue view",
    "Vision inspector",
    "Memory graph",
    "Developer trace",
    "Browser session",
  ];
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="relative py-32 px-6">
      <div className="mx-auto max-w-7xl">
        <SectionHeader tag="Screenshots" title={<>A glimpse into the interface.</>} />
        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {shots.map((s, i) => (
            <button key={s} onClick={() => setOpen(i)} className="reveal group relative aspect-video rounded-2xl overflow-hidden glass-strong hover:shadow-xl shadow-cyan/20 transition" style={{ transitionDelay: `${i * 60}ms` }}>
              <div className="absolute inset-0 aurora-bg opacity-70 group-hover:scale-110 transition-transform duration-1000" />
              <div className="absolute inset-0 grid-bg opacity-40" />
              <div className="absolute inset-0 flex items-end p-5">
                <div>
                  <div className="text-xs font-mono text-cyan uppercase tracking-widest">shot 0{i + 1}</div>
                  <div className="mt-1 text-lg font-semibold">{s}</div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
      {open !== null && (
        <div className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-md flex items-center justify-center p-6 animate-in fade-in" onClick={() => setOpen(null)}>
          <div className="glass-strong max-w-5xl w-full aspect-video relative overflow-hidden">
            <div className="absolute inset-0 aurora-bg" />
            <div className="absolute inset-0 grid-bg opacity-40" />
            <div className="absolute inset-0 flex items-center justify-center flex-col gap-2">
              <div className="text-xs font-mono text-cyan uppercase tracking-widest">shot 0{open + 1}</div>
              <div className="text-2xl font-semibold">{shots[open]}</div>
            </div>
            <button className="absolute top-4 right-4 rounded-full bg-black/10 p-2" onClick={() => setOpen(null)}><X size={16} /></button>
          </div>
        </div>
      )}
    </section>
  );
}

/* ============ Section 15: Video ============ */
function VideoSection() {
  return (
    <section id="video" className="relative py-32 px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeader tag="Video Demo" title={<>See FRIDAY in motion.</>} />
        <div className="mt-14 reveal rgb-border rounded-3xl">
          <div className="rgb-border-inner rounded-3xl" />
          <div className="relative aspect-video rounded-3xl overflow-hidden glass-strong">
            <div className="absolute inset-0 aurora-bg opacity-80" />
            <div className="absolute inset-0 grid-bg opacity-30" />
            <button className="absolute inset-0 grid place-items-center group">
              <div className="w-24 h-24 rounded-full glass-strong grid place-items-center group-hover:scale-110 transition shadow-xl shadow-cyan/20">
                <Play className="text-cyan ml-1" size={36} />
              </div>
            </button>
            <div className="absolute bottom-4 left-4 right-4 flex justify-between text-xs font-mono text-black/60">
              <span>FRIDAY · Live Demo</span><span>4K · 03:12</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============ Section 16: Download ============ */
function DownloadSection() {
  return (
    <section id="download" className="relative py-32 px-6">
      <div className="mx-auto max-w-5xl">
        <div className="relative reveal rgb-border rounded-3xl">
          <div className="rgb-border-inner rounded-3xl" />
          <div className="relative rounded-3xl glass-strong p-10 md:p-14 overflow-hidden">
            <div className="absolute inset-0 aurora-bg opacity-40" />
            <div className="relative grid md:grid-cols-[1.4fr_1fr] gap-10 items-center">
              <div>
                <SectionTag>AVAILABLE SOON</SectionTag>
                <h2 className="mt-5 text-4xl md:text-5xl font-semibold text-gradient">Bring FRIDAY home.</h2>
                <p className="mt-4 text-black/70">Windows 10 or 11. Free during public preview.</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <MagneticButton><Download size={16} /> Windows · v1.0</MagneticButton>
                  <MagneticButton variant="outline"><HardDrive size={16} /> System Requirements</MagneticButton>
                  <MagneticButton variant="ghost"><BookOpen size={16} /> Release Notes</MagneticButton>
                </div>
              </div>
              <div className="grid gap-3 text-sm">
                <div className="glass p-4"><div className="text-black/50 text-xs uppercase tracking-widest">OS</div><div className="mt-1">Windows 10 · 11 (x64)</div></div>
                <div className="glass p-4"><div className="text-black/50 text-xs uppercase tracking-widest">RAM</div><div className="mt-1">8 GB minimum · 16 GB recommended</div></div>
                <div className="glass p-4"><div className="text-black/50 text-xs uppercase tracking-widest">GPU</div><div className="mt-1">Optional · CUDA for local LLM tier</div></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============ Section 17: Docs ============ */
function DocsSection() {
  const cards = [
    { i: Rocket, t: "Quick Start", d: "From download to first voice command in three minutes." },
    { i: Download, t: "Installation", d: "Guided installer, silent MSI, and enterprise deployment." },
    { i: Mic, t: "Voice Commands", d: "Complete command reference with examples and edge cases." },
    { i: Layers, t: "Architecture", d: "Deep-dive into the pipeline, agents, and execution model." },
    { i: Terminal, t: "Developer API", d: "Programmable access to plans, actions, and memory." },
    { i: Puzzle, t: "Plugin SDK", d: "Build your own agents and publish to the plugin store." },
    { i: HelpCircle, t: "FAQ", d: "The questions we hear most, answered clearly." },
  ];
  return (
    <section id="docs" className="relative py-32 px-6">
      <div className="mx-auto max-w-7xl">
        <SectionHeader tag="Documentation" title={<>Everything you need to build with FRIDAY.</>} />
        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {cards.map(({ i: I, t, d }, idx) => (
            <div key={t} className="reveal" style={{ transitionDelay: `${idx * 50}ms` }}>
              <a href="#" className="block h-full">
                <GlassCard>
                  <I className="text-cyan" size={22} />
                  <h3 className="mt-4 text-lg font-semibold">{t}</h3>
                  <p className="mt-1 text-sm text-black/60">{d}</p>
                  <div className="mt-4 inline-flex items-center gap-1 text-cyan text-sm">Read <ArrowRight size={14} /></div>
                </GlassCard>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


/* ============ Section 19: FAQ ============ */
function FAQSection() {
  const qas = [
    ["What exactly is FRIDAY?", "FRIDAY is an AI operating system for Windows that understands goals in natural language and completes them by controlling your desktop, browser, and files."],
    ["How is FRIDAY different from ChatGPT or Copilot?", "Those systems generate text. FRIDAY plans and executes actions on your machine — opening apps, clicking, typing, browsing, and verifying results."],
    ["Which platforms are supported?", "Windows 10 and 11 today. Linux and macOS builds are on the roadmap."],
    ["Does FRIDAY require internet?", "By default FRIDAY uses hybrid AI. A local LLM tier is on the roadmap for fully offline use."],
    ["Is my data private?", "Yes. Local execution stays local. Cloud calls are opt-in and scoped to the request."],
    ["Can FRIDAY see my screen?", "Only when you allow it. Vision runs on demand for tasks that require visual context."],
    ["Can it use my browser to buy things?", "Yes, with explicit confirmation for payments. Autonomy is capped by policy."],
    ["Does FRIDAY remember me?", "Session, project, and persistent memory layers preserve context across time."],
    ["What about security?", "FRIDAY runs under your user account. Actions are auditable, cancellable, and permissioned."],
    ["Can I script it?", "Yes. A developer API and plugin SDK expose plans, actions, and memory."],
    ["Does it work offline?", "Core control works offline; reasoning depends on the selected LLM tier."],
    ["How fast is intent routing?", "Sub-second, typically under 40ms with a warm cache."],
    ["Can it schedule background jobs?", "Yes. Background tasks stream progress and can be paused, resumed, or cancelled."],
    ["What if the UI changes?", "The self-healing engine re-locates targets and continues without restarting the plan."],
    ["Can it use my voice?", "Yes. Streaming ASR with wake-word and natural interruption is built in."],
    ["Does FRIDAY replace my apps?", "No. FRIDAY orchestrates them. Your existing apps stay in charge of their domain."],
    ["What model powers FRIDAY?", "A hybrid stack combining hosted LLMs, a fine-tuned router, and (soon) a local LLM tier."],
    ["Is there an API?", "Yes, a developer API is documented; a Plugin SDK is in preview."],
    ["Is FRIDAY open source?", "Parts of the ecosystem will be open. Core control is source-available during preview."],
    ["Is FRIDAY free?", "Free during public preview. Long-term pricing will be transparent and workflow-based."],
    ["How do I contribute?", "GitHub issues, plugin proposals, and design partner slots are open — see Docs → Contribute."],
  ];
  return (
    <section id="faq" className="relative py-32 px-6">
      <div className="mx-auto max-w-4xl">
        <SectionHeader tag="FAQ" title={<>Questions, answered.</>} />
        <div className="mt-12 divide-y divide-white/5 glass-strong">
          {qas.map(([q, a], i) => <FaqItem key={q} q={q} a={a} idx={i} />)}
        </div>
      </div>
    </section>
  );
}
function FaqItem({ q, a, idx }: { q: string; a: string; idx: number }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="reveal">
      <button className="w-full text-left flex items-center gap-4 px-6 py-5 hover:bg-black/[0.02] transition" onClick={() => setOpen((o) => !o)}>
        <span className="text-xs font-mono text-cyan w-8">Q{String(idx + 1).padStart(2, "0")}</span>
        <span className="flex-1 font-medium">{q}</span>
        <span className={`text-cyan transition-transform ${open ? "rotate-45" : ""}`}>+</span>
      </button>
      <div className={`grid transition-all duration-500 ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
        <div className="overflow-hidden">
          <div className="px-6 pb-5 pl-[4.5rem] text-black/70 text-sm leading-relaxed">{a}</div>
        </div>
      </div>
    </div>
  );
}

/* ============ Section 20: Footer ============ */
function Footer() {
  const cols = [
    ["Navigation", ["Home", "Features", "Architecture", "Roadmap", "FAQ"]],
    ["Product", ["Download", "Documentation", "Plugin SDK", "Changelog"]],
    ["Community", ["GitHub", "LinkedIn", "Discord", "Twitter"]],
    ["Legal", ["Privacy", "Terms", "Security", "Contact"]],
  ] as const;
  return (
    <footer className="relative pt-24 pb-10 px-6 border-t border-black/5 overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan/60 to-transparent" />
      <div className="mx-auto max-w-7xl">
        <div className="grid md:grid-cols-[1.4fr_repeat(4,1fr)] gap-10">
          <div>
            <div className="flex items-center gap-2 font-display text-xl font-semibold">
              <span className="w-6 h-6 rounded-full" style={{ background: "radial-gradient(circle at 35% 30%, oklch(0.95 0.05 210), oklch(0.5 0.22 290))", boxShadow: "0 0 16px oklch(0.7 0.24 260 / 0.8)" }} />
              FRIDAY
            </div>
            <p className="mt-4 text-sm text-black/60 max-w-xs">The AI operating system. Speak. Command. Done.</p>
            <form className="mt-6 flex gap-2">
              <input type="email" placeholder="you@futuremail.com" className="flex-1 rounded-full bg-black/5 border border-black/5 px-4 py-2 text-sm focus:outline-none focus:border-cyan" />
              <button className="rounded-full bg-gradient-to-r from-cyan to-magenta text-white text-sm font-medium px-4 py-2">Subscribe</button>
            </form>
          </div>
          {cols.map(([h, items]) => (
            <div key={h}>
              <div className="text-xs uppercase tracking-widest text-black/50">{h}</div>
              <ul className="mt-4 space-y-2">
                {items.map((i) => <li key={i}><a href="#" className="text-sm text-black/70 hover:text-black">{i}</a></li>)}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-16 pt-6 border-t border-black/5 flex flex-wrap justify-between gap-4 text-xs text-black/40">
          <div>© 2026 FRIDAY · Kailashsinh Rajput</div>
          <div className="font-mono">status · all systems nominal</div>
        </div>
      </div>
    </footer>
  );
}

/* ============ Page ============ */
function useLenis() {
  useEffect(() => {
    let raf = 0;
    let lenis: { raf: (t: number) => void; destroy: () => void } | null = null;
    let cancelled = false;
    import("lenis").then(({ default: Lenis }) => {
      if (cancelled) return;
      lenis = new Lenis({
        duration: 1.15,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      }) as unknown as { raf: (t: number) => void; destroy: () => void };
      const loop = (time: number) => {
        lenis?.raf(time);
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    });
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      lenis?.destroy();
    };
  }, []);
}

function FridayLanding() {
  useReveal();
  useLenis();
  return (
    <div className="relative min-h-screen text-black overflow-x-hidden" style={{ background: "#fbfbfe" }}>
      <Spotlight />
      <Nav />
      <Hero />
      <CreatorSection />
      <ProblemSection />
      <WhyFridaySection />
      <ArchitectureSection />
      <FeaturesSection />
      <SmartOpenSection />
      <TaskPlanningSection />
      <AppControlSection />
      <VisionSection />
      <PerformanceSection />
      <MemorySection />
      <BrowserAgentSection />
      <ComparisonSection />
      <RoadmapSection />
      <ScreenshotsSection />
      <VideoSection />
      <DownloadSection />
      <DocsSection />

      <FAQSection />
      <Footer />
    </div>
  );
}
