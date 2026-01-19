"use client";
import React, { Suspense, useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { Github, Mail, ArrowLeft, Loader2 } from "lucide-react";
import { signIn } from "next-auth/react";

// Wrap contents in Suspense because usage of useSearchParams() causes client-side hydration issues if not suspended in Next.js 13+
function LoginContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const prompt = searchParams.get("prompt");
    const registered = searchParams.get("registered");

    const [loading, setLoading] = useState(false);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    // Listen for error in query (NextAuth redirects with ?error=...)
    useEffect(() => {
        const urlError = searchParams.get("error");
        if (urlError) {
            console.error("NextAuth Error:", urlError);
            if (urlError === "Configuration") {
                setError("System Error: Missing API configuration. Please check the console.");
            } else if (urlError === "AccessDenied") {
                setError("Access Denied: You do not have permission to sign in.");
            } else if (urlError === "OAuthSignin") {
                setError("Configuration Error: Missing or Invalid Client ID/Secret. Check .env.local.");
            } else {
                setError("Sign in failed: " + urlError);
            }
        }
    }, [searchParams]);

    // Determine callback URL (to Create page with prompt)
    const callbackUrl = prompt
        ? `/create?prompt=${encodeURIComponent(prompt)}`
        : `/create`;

    const handleSocialLogin = async (provider: string) => {
        setLoading(true);
        await signIn(provider, { callbackUrl });
    };

    const handleCredentialsLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        const res = await signIn("credentials", {
            redirect: false,
            email,
            password,
            callbackUrl
        });

        if (res?.error) {
            setError("Invalid email or password.");
            setLoading(false);
        } else {
            router.push(callbackUrl);
        }
    };

    return (
        <div className="w-full max-w-md p-8 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-xl shadow-2xl relative z-10">
            <div className="text-center mb-8">
                <Link href="/" className="inline-flex items-center text-sm text-gray-500 hover:text-white mb-6 transition-colors absolute left-8 top-8">
                    <ArrowLeft className="w-4 h-4 mr-1" /> Back
                </Link>
                <img src="/logo.png" alt="Logo" className="w-16 h-16 mx-auto mb-4 object-contain" />
                <h1 className="text-3xl font-bold text-white mb-2">Welcome Back</h1>
                <p className="text-gray-400">Sign in to continue building.</p>
            </div>

            {registered && (
                <div className="mb-4 p-3 bg-green-500/10 border border-green-500/50 rounded-lg text-green-400 text-sm text-center">
                    Account created! Please sign in.
                </div>
            )}

            {error && (
                <div className="mb-4 p-3 bg-red-500/10 border border-red-500/50 rounded-lg text-red-400 text-sm text-center">
                    {error}
                </div>
            )}

            <div className="space-y-4">
                <button
                    onClick={() => handleSocialLogin('google')}
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-3 px-4 py-3 bg-white text-black font-semibold rounded-xl hover:bg-gray-200 transition-colors disabled:opacity-50"
                >
                    <svg className="w-5 h-5" viewBox="0 0 24 24">
                        <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                        <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                        <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.84z" />
                        <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                    </svg>
                    {loading ? "Signing in..." : "Sign in with Google"}
                </button>

                <button
                    onClick={() => handleSocialLogin('github')}
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-3 px-4 py-3 bg-[#24292e] text-white font-semibold rounded-xl hover:bg-[#2f363d] border border-white/10 transition-colors disabled:opacity-50"
                >
                    <Github className="w-5 h-5" />
                    {loading ? "Signing in..." : "Sign in with GitHub"}
                </button>

                <div className="relative py-4">
                    <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-white/10"></div>
                    </div>
                    <div className="relative flex justify-center">
                        <span className="px-4 bg-[#0F0F0F] text-xs text-gray-500 uppercase">Or continue with email</span>
                    </div>
                </div>

                <form className="space-y-4" onSubmit={handleCredentialsLogin}>
                    <div>
                        <label htmlFor="email" className="block text-xs font-medium text-gray-400 mb-1 ml-1">Email Address</label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            placeholder="you@example.com"
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                            required
                            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-600 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                        />
                    </div>
                    <div>
                        <label htmlFor="password" className="block text-xs font-medium text-gray-400 mb-1 ml-1">Password</label>
                        <input
                            id="password"
                            name="password"
                            type="password"
                            placeholder="••••••••"
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                            required
                            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-600 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                        />
                    </div>
                    <button type="submit" disabled={loading} className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl transition-all shadow-lg shadow-blue-900/20 disabled:opacity-50 flex items-center justify-center">
                        {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Sign In"}
                    </button>
                </form>
            </div>

            <p className="mt-8 text-center text-xs text-gray-500">
                Don't have an account? <Link href={prompt ? `/register?prompt=${encodeURIComponent(prompt)}` : "/register"} className="underline hover:text-white">Sign Up</Link>
            </p>
        </div>
    );
}

export default function LoginPage() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-black relative overflow-hidden px-4">
            {/* Background Ambience */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-600/20 rounded-full blur-[128px]" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-purple-600/20 rounded-full blur-[128px]" />
            </div>

            <Suspense fallback={<div className="text-white">Loading...</div>}>
                <LoginContent />
            </Suspense>
        </div>
    );
}
