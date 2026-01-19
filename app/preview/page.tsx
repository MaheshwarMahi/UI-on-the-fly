"use client";
import React, { useEffect, useState } from "react";
import { LiveProvider, LiveError, LivePreview } from "react-live";
import * as Lucide from "lucide-react";
import * as Recharts from "recharts";

export default function PreviewPage() {
    const [code, setCode] = useState<string>("");
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        const stored = localStorage.getItem("ui-fly-preview-code");
        if (stored) {
            setCode(stored);
        }
    }, []);

    if (!mounted) return <div className="min-h-screen bg-black text-blue-500 p-10 font-mono">Initializing Preview Environment...</div>;

    if (!code) return (
        <div className="min-h-screen bg-black text-gray-400 p-10 flex flex-col items-center justify-center font-mono">
            <h1 className="text-xl text-white mb-4">No Code Found</h1>
            <p>Please return to the editor and click "Open in New Tab" again.</p>
            <p className="text-xs mt-4 opacity-50">localStorage key 'ui-fly-preview-code' is empty.</p>
        </div>
    );

    // Same scope as CodeViewer (no manual render function needed, LivePreview handles it)
    const scope = {
        React,
        useState,
        useEffect,
        Lucide,
        ...Lucide,
        Recharts,
        ...Recharts
    };

    return (
        <div className="min-h-screen bg-gray-900 relative">
            <LiveProvider
                code={code}
                scope={scope}
                noInline={true}
            >
                {/* Error Overlay */}
                <div className="fixed top-0 left-0 w-full z-50 pointer-events-none">
                    <LiveError className="bg-red-900/90 text-red-200 p-4 font-mono text-sm border-b border-red-500 pointer-events-auto" />
                </div>

                {/* The Component Rendered by React-Live */}
                <div className="min-h-screen w-full">
                    <LivePreview Component={React.Fragment} />
                </div>
            </LiveProvider>
        </div>
    );
}
