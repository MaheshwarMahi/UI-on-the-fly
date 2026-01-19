"use client";

import { Sandpack } from "@codesandbox/sandpack-react";

const simpleCode = `export default function App() {
  return (
    <div className="flex h-screen items-center justify-center bg-gray-900 text-white">
      <h1 className="text-3xl font-bold text-blue-500">
        Ready to Create
      </h1>
    </div>
  );
}`;

export default function SandpackWrapper({ code }: { code: string }) {
  const validCode = typeof code === "string" && code.trim() !== "" ? code : simpleCode;

  return (
    <div className="h-full w-full">
      <Sandpack
        template="react"
        theme="dark"
        options={{
          showNavigator: false,
          showTabs: true,
          editorHeight: "100%",
        }}
        files={{
          "/App.js": validCode,
        }}
        customSetup={{
          dependencies: {
            "lucide-react": "latest",
            "recharts": "2.5.0",
          },
        }}
      />
    </div>
  );
}
