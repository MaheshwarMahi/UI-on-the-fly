"use client";
import { useState, useEffect, Suspense } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import * as Lucide from "lucide-react";

const CodeViewer = dynamic(() => import("../../components/CodeViewer"), {
    ssr: false,
    loading: () => <div className="text-white p-10 flex items-center justify-center">Loading Preview Engine...</div>
});

function CreateContent() {
    const searchParams = useSearchParams();
    const initialPrompt = searchParams.get("prompt") || "";

    const [prompt, setPrompt] = useState(initialPrompt);
    const [code, setCode] = useState("");

    // Update prompt if URL param changes (optional, but good for consistency)
    useEffect(() => {
        const p = searchParams.get("prompt");
        if (p) setPrompt(p);
    }, [searchParams]);

    const [loading, setLoading] = useState(false);
    const [useProModel, setUseProModel] = useState(false);

    const suggestions = [
        "Login page with glassmorphism",
        "Crypto dashboard with Recharts",
        "Ecommerce product card with hover effects",
        "Landing page with hero section"
    ];

    const generateUI = async () => {
        if (!prompt) return;
        setLoading(true);

        try {
            const res = await fetch("/api/generate", {
                method: "POST",
                body: JSON.stringify({
                    prompt,
                    currentCode: code,
                    useProModel
                }),
            });
            const data = await res.json();
            if (data.code) {
                setCode(data.code);
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const fixCode = async () => {
        if (!code) return;
        setLoading(true);

        try {
            const res = await fetch("/api/generate", {
                method: "POST",
                body: JSON.stringify({
                    prompt: "Fix any syntax errors or bugs in this code. Return the fixed full code.",
                    currentCode: code,
                    useProModel: true
                }),
            });
            const data = await res.json();
            if (data.code) {
                setCode(data.code);
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex flex-col h-screen bg-black text-white overflow-hidden">
            {/* HEADER */}
            <header className="h-16 border-b border-white/10 flex items-center justify-between px-6 bg-[#0a0a0a]">
                <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
                    <img src="/logo.png" alt="UI-on-the-Fly Logo" className="w-[98px] h-[98px] object-contain" />

                </Link>
                <div className="flex items-center gap-4">
                    <span className="text-xs text-gray-400 bg-white/5 px-3 py-1 rounded-full border border-white/5 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                        Editor Active
                    </span>
                </div>
            </header>

            {/* MAIN EDITOR LAYOUT */}
            <div className="flex-1 flex flex-col md:flex-row overflow-hidden">

                {/* LEFT PANEL: INPUTS */}
                <div className="w-full md:w-[400px] flex flex-col gap-4 p-6 border-r border-white/10 bg-[#0F0F0F] overflow-y-auto">
                    <div>
                        <h2 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
                            Describe your UI
                        </h2>
                        <p className="text-sm text-gray-500">What do you want to build today?</p>
                    </div>

                    <textarea
                        className="w-full h-40 p-4 bg-black/50 text-white placeholder-gray-600 border border-white/10 rounded-xl resize-none focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 transition-all text-sm custom-scrollbar"
                        placeholder="Ex: A dark mode dashboard with a sidebar..."
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                    />

                    <div className="flex gap-2">
                        <button
                            onClick={generateUI}
                            disabled={loading || !prompt}
                            className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white p-3 rounded-xl font-bold disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-blue-900/20 active:scale-95 flex items-center justify-center gap-2"
                        >
                            {loading ? (
                                <>
                                    <Lucide.Loader2 className="w-5 h-5 animate-spin" />
                                    Thinking...
                                </>
                            ) : (
                                <>
                                    <Lucide.Sparkles className="w-5 h-5" />
                                    Generate
                                </>
                            )}
                        </button>
                        <button
                            onClick={fixCode}
                            disabled={loading || !code}
                            className="px-4 bg-red-500/10 hover:bg-red-500/20 text-red-500 border border-red-500/50 rounded-xl font-medium disabled:opacity-30 disabled:cursor-not-allowed transition-all active:scale-95"
                            title="Attempt to Auto-Fix Bugs"
                        >
                            <Lucide.Wrench className="w-5 h-5" />
                        </button>
                    </div>

                    <div className="h-px bg-white/10 my-2" />

                    <div>
                        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Quick Start</p>
                        <div className="flex flex-col gap-2">
                            {suggestions.map((s) => (
                                <button
                                    key={s}
                                    onClick={() => setPrompt(s)}
                                    className="text-left text-xs p-3 rounded-lg bg-white/5 border border-white/5 hover:bg-white/10 hover:border-white/20 text-gray-300 transition-all flex items-center gap-2 group"
                                >
                                    <Lucide.ArrowRight className="w-3 h-3 text-gray-600 group-hover:text-blue-400 transition-colors" />
                                    {s}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="mt-auto">
                        <label className="flex items-center gap-3 cursor-pointer bg-white/5 p-3 rounded-xl border border-white/5 hover:bg-white/10 transition-colors">
                            <input
                                type="checkbox"
                                checked={useProModel}
                                onChange={(e) => setUseProModel(e.target.checked)}
                                className="w-4 h-4 text-blue-600 rounded bg-black border-gray-600 focus:ring-blue-500"
                            />
                            <div className="flex flex-col">
                                <span className="font-semibold text-sm text-gray-300">Deep Thinking Mode</span>
                                <span className="text-[10px] text-gray-500">Slower generation, better logic.</span>
                            </div>
                        </label>
                    </div>
                </div>

                {/* RIGHT PANEL: PREVIEW */}
                <div className="flex-1 bg-black relative">
                    <CodeViewer code={code} />
                </div>

            </div>
        </div>
    );
}

export default function CreatePage() {
    return (
        <Suspense fallback={<div className="min-h-screen bg-black text-white flex items-center justify-center">Loading...</div>}>
            <CreateContent />
        </Suspense>
    );
}
