"use client";

import React, { Component, ErrorInfo, ReactNode } from "react";
import * as Lucide from "lucide-react";

interface Props {
    children?: ReactNode;
}

interface State {
    hasError: boolean;
    error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
    public state: State = {
        hasError: false,
        error: null,
    };

    public static getDerivedStateFromError(error: Error): State {
        // Update state so the next render will show the fallback UI.
        return { hasError: true, error };
    }

    public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
        console.error("Uncaught error:", error, errorInfo);
    }

    public render() {
        if (this.state.hasError) {
            return (
                <div className="flex flex-col items-center justify-center h-full p-6 text-center text-red-400 bg-red-900/10 border border-red-500/20 rounded-xl m-4">
                    <Lucide.AlertCircle className="w-12 h-12 mb-4 text-red-500" />
                    <h2 className="text-lg font-bold text-white mb-2">Something went wrong</h2>
                    <p className="text-sm text-red-300 max-w-md break-words">
                        {this.state.error?.message || "An unexpected error occurred in the generated component."}
                    </p>
                    <button
                        onClick={() => this.setState({ hasError: false, error: null })}
                        className="mt-6 px-4 py-2 bg-red-600 hover:bg-red-500 text-white rounded-lg text-sm font-semibold transition-colors"
                    >
                        Try Again
                    </button>
                </div>
            );
        }

        return this.props.children;
    }
}
