"use client";

import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { LiveProvider, LiveEditor, LiveError, LivePreview } from 'react-live';
import * as Lucide from 'lucide-react';
import * as Recharts from 'recharts';
import { ErrorBoundary } from './ErrorBoundary';

const simpleCode = `function App() {
  return (
    <div className="flex h-screen items-center justify-center bg-gray-900 text-white">
      <h1 className="text-3xl font-bold text-blue-500">
        Ready to Create
      </h1>
    </div>
  );
}

render(<App />);`;

export default function CodeViewer({ code }: { code: string }) {
  const [activeTab, setActiveTab] = useState<'preview' | 'code'>('preview');
  const validCode = typeof code === "string" && code.trim() !== "" ? code : simpleCode;

  // Convert ReactDOM.render format to render() format for React Live
  const convertedCode = validCode
    .replace(/ReactDOM\.render\s*\(\s*<App\s*\/?>\s*,\s*document\.getElementById\s*\(['"]root['"]\)\s*\);?/g, 'render(<App />);')
    .replace(/render\s*\(\s*<App\s*\/?>\s*,\s*document\.getElementById\s*\(['"]root['"]\)\s*\);?/g, 'render(<App />);')
    .replace(/const\s+\{[\s\S]*?\}\s*=\s*(React|Lucide|Recharts)[\s\S]*?;/gi, '')
    .replace(/const\s+\w+\s*=\s*(React|Lucide|Recharts)\.[\s\S]*?;/gi, '')
    .replace(/import\s+.*?from\s+['"].*?['"];?/gi, '');

  // Function to open in new tab
  const openInNewTab = () => {
    if (!validCode) return;

    // Use LocalStorage to pass code to the preview page
    // This avoids URL length limits and ensures we use the exact same environment (libs) as the main app.
    localStorage.setItem('ui-fly-preview-code', convertedCode);
    window.open('/preview', '_blank');
  };

  // Function to copy code
  const copyCode = () => {
    navigator.clipboard.writeText(validCode);
    alert('Code copied to clipboard!');
  };

  return (
    <div className="h-full w-full flex flex-col bg-gray-900">
      {/* Tab Navigation with Actions */}
      <div className="flex items-center justify-between border-b border-gray-700 bg-gray-800">
        <div className="flex flex-1">
          <button
            onClick={() => setActiveTab('preview')}
            className={`flex-1 px-6 py-3 font-semibold transition-all ${activeTab === 'preview'
              ? 'bg-gray-900 text-blue-400 border-b-2 border-blue-400'
              : 'text-gray-400 hover:text-gray-200 hover:bg-gray-750'
              }`}
          >
            <div className="flex items-center justify-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
              Preview
            </div>
          </button>
          <button
            onClick={() => setActiveTab('code')}
            className={`flex-1 px-6 py-3 font-semibold transition-all ${activeTab === 'code'
              ? 'bg-gray-900 text-blue-400 border-b-2 border-blue-400'
              : 'text-gray-400 hover:text-gray-200 hover:bg-gray-750'
              }`}
          >
            <div className="flex items-center justify-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              </svg>
              Code
            </div>
          </button>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 px-4">
          <button
            onClick={copyCode}
            className="p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded-lg transition-colors"
            title="Copy Code"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
          </button>
          <button
            onClick={openInNewTab}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold rounded-lg transition-colors"
            title="Open in New Tab"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
            Open in New Tab
          </button>
        </div>
      </div>

      <LiveProvider
        code={convertedCode}
        noInline={true}
        scope={{
          React,
          useState,
          useEffect,
          useCallback,
          useMemo,
          useRef,
          Lucide,
          ...Lucide,
          Recharts,
          ...Recharts
        }}
      >
        {/* Tab Content */}
        <div className="flex-1 overflow-hidden">
          {activeTab === 'preview' ? (
            <div
              className="h-full w-full overflow-auto bg-gray-100"
              style={{
                backgroundImage: 'radial-gradient(#cbd5e1 1px, transparent 1px)',
                backgroundSize: '20px 20px'
              }}
            >
              <LiveError
                style={{
                  color: '#dc2626',
                  backgroundColor: '#fee2e2',
                  padding: '12px',
                  fontFamily: 'monospace',
                  fontSize: '13px',
                  borderBottom: '1px solid #fecaca',
                  position: 'sticky',
                  top: 0,
                  zIndex: 10
                }}
              />
              <ErrorBoundary>
                {/* Container with max-width to prevent overflow */}
                <div className="w-full h-full" style={{ minHeight: '100vh' }}>
                  <LivePreview
                    style={{
                      width: '100%',
                      height: '100%',
                      display: 'block',
                    }}
                  />
                </div>
              </ErrorBoundary>
            </div>
          ) : (
            <div className="h-full bg-gray-900 overflow-auto relative">
              <button
                onClick={copyCode}
                className="absolute top-4 right-4 z-10 px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold rounded-lg transition-colors"
              >
                Copy Code
              </button>
              <LiveEditor
                style={{
                  fontFamily: 'Menlo, Monaco, "Courier New", monospace',
                  fontSize: 14,
                  backgroundColor: '#111827',
                  height: '100%',
                  overflow: 'auto',
                  padding: '16px',
                }}
              />
            </div>
          )}
        </div>
      </LiveProvider>
    </div>
  );
}