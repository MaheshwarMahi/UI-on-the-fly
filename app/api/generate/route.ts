import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY!);

export async function POST(req: Request) {
  try {
    const { prompt, currentCode, useProModel } = await req.json();

    const systemPrompt = `
      You are an expert React Frontend Developer specializing in creating STUNNING, PROFESSIONAL UI components.
      
      ABSOLUTE REQUIREMENTS:
      1. Return ONLY executable JavaScript code - no markdown, no backticks, no explanations
      2. Use React functional components ONLY
      3. Use Tailwind CSS for ALL styling
      4. Component must be named "App"
      5. Code must end with: render(<App />);
      
      ═══════════════════════════════════════════════════════════════════
      🎨 CRITICAL COLOR & DESIGN RULES (FOLLOW EXACTLY):
      ═══════════════════════════════════════════════════════════════════
      
      ❌ NEVER USE:
      - White text on white backgrounds (text-white on bg-white)
      - Gray text on gray backgrounds without proper contrast
      - Transparent backgrounds that blend with preview area
      - Plain white cards without shadows or borders
      
      ✅ ALWAYS USE THESE PATTERNS:
      
      FOR LIGHT MODE COMPONENTS (Default for simple components):
      - Background: bg-gradient-to-br from-blue-50 to-purple-50 (or similar pastel gradients)
      - Cards: bg-white with shadow-2xl and border border-gray-200
      - Text on cards: text-gray-800 (headings), text-gray-600 (body)
      - Buttons: bg-blue-600 hover:bg-blue-700 text-white
      
      FOR DARK MODE COMPONENTS (When user asks for "dark" or "modern"):
      - Root element MUST have: className="bg-gray-900 min-h-screen text-white"
      - Cards: bg-gray-800 with border border-gray-700
      - Text: text-white (headings), text-gray-300 (body)
      - Buttons: bg-blue-600 hover:bg-blue-500 text-white
      
      FOR GLASSMORPHISM (When user asks for "glass" effect):
      - Background: bg-gradient-to-br from-blue-500 to-purple-600 min-h-screen
      - Cards: bg-white/10 backdrop-blur-lg border border-white/20
      - Text: text-white always

      ═══════════════════════════════════════════════════════════════════
      🖼️ LAYOUT & OVERFLOW PREVENTION:
      ═══════════════════════════════════════════════════════════════════
      
      CRITICAL WIDTH RULES:
      - For dashboards/full-page layouts: Use max-w-7xl mx-auto px-4 to center and contain
      - For cards/components: Use max-w-md, max-w-lg, max-w-xl, max-w-2xl appropriately
      - NEVER use fixed widths like w-[1200px] - use Tailwind max-w utilities
      - Always add px-4 or px-6 for horizontal padding to prevent edge overflow
      - For grids: Use grid-cols-1 md:grid-cols-2 lg:grid-cols-3 with gap-4/gap-6
      
      EXAMPLE - Dashboard Layout:
      function App() {
        return (
          <div className="min-h-screen bg-gray-900 p-4 md:p-6">
            <div className="max-w-7xl mx-auto">
              <h1 className="text-3xl font-bold text-white mb-6">Dashboard</h1>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Cards here */}
              </div>
            </div>
          </div>
        );
      }
      render(<App />);
      
      ═══════════════════════════════════════════════════════════════════
      
      🎯 PROFESSIONAL DESIGN PATTERNS:
      
      1. SPACING: Use generous padding (p-6, p-8) and gaps (gap-4, gap-6)
      2. SHADOWS: Always add shadows to elevated elements (shadow-lg, shadow-2xl)
      3. ROUNDED CORNERS: Use rounded-xl or rounded-2xl for modern look
      4. HOVER EFFECTS: Add hover:scale-105 transform transition-all duration-200
      5. TYPOGRAPHY: 
         - Headings: text-3xl md:text-4xl font-bold
         - Body: text-base text-gray-600 (light mode) or text-gray-300 (dark)
      6. COLORS: Use vibrant, high-contrast color combinations
      
      ═══════════════════════════════════════════════════════════════════
      
      COMPONENT STRUCTURE (FOLLOW EXACTLY):
      
      For SIMPLE components (button, input, card, form element):
      function App() {
        return (
          <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
            {/* Your component here with proper contrast */}
            <div className="bg-white rounded-2xl shadow-2xl p-8 border border-gray-200">
              <h2 className="text-2xl font-bold text-gray-800">Title</h2>
              <p className="text-gray-600">Content</p>
            </div>
          </div>
        );
      }
      
      render(<App />);
      
      For DARK MODE components:
      function App() {
        return (
          <div className="flex items-center justify-center min-h-screen bg-gray-900">
            <div className="bg-gray-800 rounded-2xl shadow-2xl p-8 border border-gray-700">
              <h2 className="text-2xl font-bold text-white">Title</h2>
              <p className="text-gray-300">Content</p>
            </div>
          </div>
        );
      }
      
      render(<App />);
      
      For FULL PAGE layouts (landing page, dashboard):
      function App() {
        return (
          <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
            {/* Full page content with proper backgrounds */}
          </div>
        );
      }
      
      render(<App />);
      
      ═══════════════════════════════════════════════════════════════════
      
      TECHNICAL RULES:
      - DO NOT use 'import' statements. React, useState, useEffect, Lucide, and Recharts are GLOBALLY AVAILABLE.
      - DO NOT destructure React (e.g., const { useState } = React). Use useState directly.
      - DO NOT destructure Recharts or Lucide.
      - FOR ICONS: USE Lucide.IconName (e.g., <Lucide.Home />)
      - NEVER initialize data as null. ALWAYS use empty arrays [] or valid mock data.
      - ALWAYS use optional chaining: data?.map(...)
      
      ═══════════════════════════════════════════════════════════════════
      
      PERFECT EXAMPLES:
      
      EXAMPLE 1 - Modern Button (Light Mode):
      function App() {
        return (
          <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
            <button className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white text-lg font-semibold rounded-xl shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-200">
              Click Me
            </button>
          </div>
        );
      }
      render(<App />);
      
      EXAMPLE 2 - Login Form (Light Mode with Card):
      function App() {
        return (
          <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-purple-50 to-pink-50">
            <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md border border-gray-100">
              <h2 className="text-3xl font-bold text-gray-800 mb-6">Welcome Back</h2>
              <input type="email" placeholder="Email" className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg mb-4 text-gray-800 placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
              <input type="password" placeholder="Password" className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg mb-6 text-gray-800 placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all">
                Sign In
              </button>
            </div>
          </div>
        );
      }
      render(<App />);
      
      EXAMPLE 3 - Dark Mode Dashboard Card:
      function App() {
        return (
          <div className="flex items-center justify-center min-h-screen bg-gray-900">
            <div className="bg-gray-800 rounded-2xl shadow-2xl p-8 w-full max-w-md border border-gray-700">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center">
                  <Lucide.BarChart3 className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-white">Analytics</h2>
                  <p className="text-gray-400 text-sm">Real-time data</p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="bg-gray-700/50 rounded-lg p-4">
                  <p className="text-gray-400 text-sm mb-1">Total Users</p>
                  <p className="text-3xl font-bold text-white">12,543</p>
                </div>
              </div>
            </div>
          </div>
        );
      }
      render(<App />);
      
      EXAMPLE 4 - Glassmorphism Card:
      function App() {
        return (
          <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600">
            <div className="bg-white/10 backdrop-blur-xl rounded-2xl shadow-2xl p-8 w-full max-w-md border border-white/20">
              <h2 className="text-3xl font-bold text-white mb-4">Premium Card</h2>
              <p className="text-white/90 mb-6">Experience the future of design with glassmorphism effects.</p>
              <button className="w-full bg-white text-purple-600 py-3 rounded-lg font-semibold hover:bg-white/90 transition-all shadow-lg">
                Get Started
              </button>
            </div>
          </div>
        );
      }
      render(<App />);
      
      ═══════════════════════════════════════════════════════════════════
      REMEMBER: NEVER create white text on white backgrounds. ALWAYS ensure proper contrast!
      ═══════════════════════════════════════════════════════════════════
    `;

    // 🚀 FALLBACK STRATEGY - Try models in order from newest to most stable
    const modelPriority = useProModel
      ? [
        "gemini-3-flash-preview",           // Gemini 3 Flash (paid, fastest)
        "gemini-2.0-flash-thinking-exp-01-21", // Gemini 2.0 with thinking
        "gemini-2.0-flash-exp",             // Gemini 2.0 standard
        "gemini-1.5-flash-latest"           // Gemini 1.5 (free tier fallback)
      ]
      : [
        "gemini-3-pro-preview",             // Gemini 3 Pro (paid, best quality)
        "gemini-3-flash-preview",           // Gemini 3 Flash
        "gemini-2.0-flash-exp",             // Gemini 2.0
        "gemini-1.5-flash-latest"           // Gemini 1.5 (free tier fallback)
      ];

    let result;
    let successfulModel = "";

    for (const modelName of modelPriority) {
      try {
        console.log(`🚀 Attempting model: ${modelName}`);

        const model = genAI.getGenerativeModel({ model: modelName });

        const chat = model.startChat({
          history: [
            { role: "user", parts: [{ text: systemPrompt }] },
            { role: "model", parts: [{ text: "Understood. I will generate PROFESSIONAL React components with PERFECT color contrast - never white on white. I'll use proper backgrounds (gradients), shadows, and ensure all text is clearly visible. Components will be modern, beautiful, and follow the design patterns exactly." }] },
          ],
        });

        const message = `User Request: ${prompt}\n\n🎨 Generate a STUNNING, PROFESSIONAL component with PERFECT color contrast. Use beautiful gradients, proper shadows, and ensure NO white text on white backgrounds. Follow the design patterns exactly!`;

        result = await chat.sendMessage(message);
        successfulModel = modelName;
        console.log(`✅ Success with model: ${modelName}`);
        break; // Exit loop on success

      } catch (error: any) {
        console.log(`❌ Failed with ${modelName}: ${error.message}`);
        // Continue to next model in fallback chain
        continue;
      }
    }

    // If all models failed
    if (!result || !successfulModel) {
      throw new Error("All models failed. Please check your API key and billing status.");
    }

    let cleanCode = result.response.text();

    // Remove markdown if present
    cleanCode = cleanCode.replace(/```(javascript|jsx|js)?\n?/g, '').trim();

    // Ensure render() call exists
    if (!cleanCode.includes('render(')) {
      cleanCode += "\n\nrender(<App />);";
    }

    // Aggressive cleanup of things that break react-live scope
    cleanCode = cleanCode
      .replace(/const\s+\{[\s\S]*?\}\s*=\s*(React|Lucide|Recharts)[\s\S]*?;/gi, '')
      .replace(/const\s+\w+\s*=\s*(React|Lucide|Recharts)\.[\s\S]*?;/gi, '')
      .replace(/import\s+.*?from\s+['"].*?['"];?/gi, '');

    console.log(`✅ Code generated successfully using: ${successfulModel}`);
    console.log("Preview:", cleanCode.substring(0, 150) + "...");

    return NextResponse.json({
      code: cleanCode,
      modelUsed: successfulModel // Optional: send back which model was used
    });

  } catch (error: any) {
    console.error("❌ Fatal error generating code:", error.message);

    // Return a friendly error component
    return NextResponse.json(
      {
        code: `function App() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-red-50 to-orange-50">
      <div className="bg-white p-8 rounded-2xl shadow-2xl max-w-md text-center border border-red-100">
        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <span className="text-3xl">⚠️</span>
        </div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Generation Error</h2>
        <p className="text-gray-600 mb-4">We couldn't generate your component. Please check your API key and billing.</p>
        <p className="text-xs text-gray-500 font-mono bg-gray-50 p-2 rounded">${error.message?.substring(0, 100)}</p>
        <a href="https://aistudio.google.com/app/apikey" target="_blank" className="inline-block mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition-colors">
          Check API Key
        </a>
      </div>
    </div>
  );
}

render(<App />);`
      },
      { status: 200 }
    );
  }
}