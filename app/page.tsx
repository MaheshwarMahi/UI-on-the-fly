"use client";
import { useState, useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";

// Dynamic import for the CodeViewer to avoid SSR issues with react-live
const CodeViewer = dynamic(() => import("../components/CodeViewer"), {
  ssr: false,
  loading: () => <div className="p-8 text-center text-blue-400">Initializing Preview Engine...</div>
});

// --- ICONS (Raw SVGs to avoid dependencies) ---
const Icons = {
  Sparkles: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
    </svg>
  ),
  ArrowRight: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
    </svg>
  ),
  Image: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  ),
  Zap: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  ),
  Palette: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
    </svg>
  ),
  Smartphone: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
    </svg>
  ),
  Code: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
    </svg>
  ),
  Close: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
  ),
  Github: () => (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
    </svg>
  )
};

// --- COMPONENTS ---

function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 md:px-12 backdrop-blur-md bg-black/50 border-b border-white/5">
      <div className="flex items-center gap-2">
        <img src="/logo.png" alt="UI-on-the-Fly Logo" className="w-[98px] h-[98px] object-contain" />
      </div>

      <div className="hidden md:flex items-center gap-8 text-sm text-gray-400 font-medium">
        <a href="#features" className="hover:text-white transition-colors">Features</a>
        <a href="#showcase" className="hover:text-white transition-colors">Showcase</a>

        <a href="https://github.com" target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:text-white transition-colors">
          <Icons.Github /> GitHub
        </a>
      </div>

      <Link href="/login" className="hidden md:block px-6 py-2 rounded-full bg-white text-black font-semibold text-sm hover:scale-105 transition-transform">
        Get Started
      </Link>
    </nav>
  );
}

function FeatureCard({ icon: Icon, title, desc }: { icon: any, title: string, desc: string }) {
  return (
    <div className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-blue-500/30 transition-all hover:-translate-y-1">
      <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400 mb-4">
        <Icon />
      </div>
      <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
      <p className="text-gray-400 text-sm leading-relaxed">{desc}</p>
    </div>
  );
}

// --- MAIN PAGE ---

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [particles, setParticles] = useState<{ width: string, height: string, top: string, left: string, duration: string, delay: string }[]>([]);

  // Track scroll for parallax effects & generate particles
  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);

    // Generate particles only on client side
    setParticles([...Array(20)].map(() => ({
      width: Math.random() * 4 + 'px',
      height: Math.random() * 4 + 'px',
      top: Math.random() * 100 + '%',
      left: Math.random() * 100 + '%',
      duration: (Math.random() * 5 + 5) + 's',
      delay: (Math.random() * 2) + 's'
    })));

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const generateUI = async () => {
    if (!prompt) return;
    setLoading(true);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        body: JSON.stringify({
          prompt,
          currentCode: "", // We start fresh from homepage
          useProModel: false
        }),
      });
      const data = await res.json();
      if (data.code) {
        setCode(data.code);
        setModalOpen(true);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white font-sans overflow-x-hidden selection:bg-blue-500/30">
      <Navbar />

      {/* HERO SECTION */}
      <section className="relative min-h-screen flex flex-col items-center justify-center pt-20 px-4 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-[128px] animate-pulse-glow" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[128px] animate-pulse-glow" style={{ animationDelay: "2s" }} />

          {/* Particles (Client-side only to avoid hydration mismatch) */}
          {particles.map((p, i) => (
            <div
              key={i}
              className="absolute rounded-full bg-white/20 animate-float"
              style={{
                width: p.width,
                height: p.height,
                top: p.top,
                left: p.left,
                animationDuration: p.duration,
                animationDelay: p.delay
              }}
            />
          ))}
        </div>

        <div className="relative z-10 text-center max-w-4xl mx-auto flex flex-col items-center gap-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-blue-300 mb-4 animate-float">
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
            Powered by Gemini 3 Pro 🚀
          </div>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white leading-tight">
            Build your <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500 italic">favourite UI</span>
          </h1>

          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto">
            Generate production-ready React components with AI in seconds.
            Just describe it, and watch it come to life.
          </p>

          {/* INPUT CARD */}
          <div className="w-full max-w-2xl mt-8 relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative p-2 bg-black/60 backdrop-blur-xl border border-white/10 rounded-2xl">
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Describe your UI component... (e.g., a modern pricing card with glassmorphism)"
                className="w-full h-32 p-4 bg-transparent text-white placeholder-gray-500 resize-none focus:outline-none text-lg"
              />
              <div className="flex items-center justify-between px-4 pb-2">
                <button className="p-2 rounded-lg hover:bg-white/10 text-gray-400 hover:text-white transition-colors" title="Attach Image (Coming Soon)">
                  <Icons.Image />
                </button>
                <button
                  onClick={() => {
                    if (!prompt) return;
                    const params = new URLSearchParams();
                    params.set("prompt", prompt);
                    window.location.href = `/login?${params.toString()}`;
                  }}
                  disabled={!prompt}
                  className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-semibold rounded-xl transition-all hover:scale-105 shadow-lg shadow-blue-900/20 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Generate <Icons.ArrowRight />
                </button>
              </div>
            </div>
          </div>

          {/* PRESET SUGGESTIONS */}
          <div className="flex flex-wrap justify-center gap-2 mt-6">
            {["Login Form", "Crypto Dashboard", "Product Card", "Hero Section"].map((suggestion) => (
              <button
                key={suggestion}
                onClick={() => setPrompt(suggestion + " with modern styling")}
                className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>

        {/* Horizon Glow at Bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-64 earth-horizon translate-y-1/2" />
      </section>

      {/* SHOWCASE SECTION */}
      <section id="showcase" className="py-24 relative z-10 bg-black/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400 mb-4">
              Stunning results, instantly.
            </h2>
            <p className="text-gray-400">See what others are building with UI-on-the-Fly.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { id: 1, title: "Crypto Dashboard", img: "https://placehold.co/800x600/171717/3b82f6?text=Crypto+Dashboard&font=roboto" },
              { id: 2, title: "Login Screen", img: "https://placehold.co/800x600/171717/8b5cf6?text=Login+Panel&font=roboto" },
              { id: 3, title: "E-commerce Card", img: "https://placehold.co/800x600/171717/ec4899?text=Product+Card&font=roboto" }
            ].map((item) => (
              <div key={item.id} className="group relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 bg-white/5 cursor-pointer">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent flex items-end p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div>
                    <h4 className="font-bold text-white text-lg">{item.title}</h4>
                    <span className="text-sm text-blue-400">View source</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section id="features" className="py-24 bg-gradient-to-b from-black to-[#050510] relative z-10 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <FeatureCard
              icon={Icons.Zap}
              title="Lightning Fast"
              desc="Generate complex components in seconds with optimized Gemini 3 models."
            />
            <FeatureCard
              icon={Icons.Palette}
              title="Beautiful UI"
              desc="Pre-trained on modern design systems to ensure premium aesthetics by default."
            />
            <FeatureCard
              icon={Icons.Smartphone}
              title="Responsive"
              desc="All generated codes are ensuring mobile-first responsiveness out of the box."
            />
            <FeatureCard
              icon={Icons.Code}
              title="Production Ready"
              desc="Clean, semantic React code with Tailwind CSS that you can copy-paste directly."
            />
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-12 border-t border-white/5 bg-black text-center relative z-10">
        <p className="text-gray-500 text-sm">
          © 2026 UI-on-the-Fly. Powered by Google Gemini 3.
        </p>
      </footer>

      {/* CODE RESULT MODAL */}
      {modalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={() => setModalOpen(false)} />
          <div className="relative w-full h-full max-w-7xl bg-[#0F0F0F] rounded-2xl border border-white/10 shadow-2xl overflow-hidden flex flex-col">
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/5 bg-[#121212]">
              <h3 className="font-bold text-white">Generated Component</h3>
              <div className="flex items-center gap-4">
                <button onClick={() => setModalOpen(false)} className="text-gray-400 hover:text-white">
                  <Icons.Close />
                </button>
              </div>
            </div>
            <div className="flex-1 overflow-hidden">
              <CodeViewer code={code} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}