"use client";

import { SignIn, useAuth } from "@clerk/nextjs";
import { useEffect, useState } from "react";

export default function Page() {
  const [showDemo, setShowDemo] = useState(false);
  const [showDemoPanel, setShowDemoPanel] = useState(false);
  const { isLoaded, isSignedIn } = useAuth();

  useEffect(() => {
    if (!isLoaded) return;

    const frame = requestAnimationFrame(() => setShowDemoPanel(true));
    return () => cancelAnimationFrame(frame);
  }, [isLoaded]);

  const copyValue = async (value: string) => {
    await navigator.clipboard.writeText(value);
  };

  return (
    <div className="flex flex-col items-center gap-4 py-8">
      <SignIn />

      {showDemoPanel && !isSignedIn && (
        <div className="w-full max-w-[400px] rounded-xl border border-blue-200 bg-blue-50 p-4 text-blue-950 shadow-sm">
          <button
            type="button"
            onClick={() => setShowDemo((visible) => !visible)}
            className="flex w-full items-center justify-between text-left font-semibold"
          >
            <span>Want to try Learnova first?</span>
            <span aria-hidden="true">{showDemo ? "−" : "+"}</span>
          </button>

          {showDemo && (
            <div className="mt-3 space-y-3 text-sm">
              <p>Use these test credentials to explore the app:</p>
              <div className="space-y-2 rounded-lg bg-white p-3 text-xs">
                <div className="flex items-center justify-between gap-3">
                  <p className="min-w-0 break-all font-mono">Email: demo@learnova.com</p>
                  <button
                    type="button"
                    onClick={() => copyValue("demo@learnova.com")}
                    className="shrink-0 rounded-md bg-blue-600 px-2.5 py-1.5 font-medium text-white hover:bg-blue-700"
                  >
                    Copy
                  </button>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <p className="min-w-0 break-all font-mono">Password: DemoAccount123!</p>
                  <button
                    type="button"
                    onClick={() => copyValue("DemoAccount123!")}
                    className="shrink-0 rounded-md bg-blue-600 px-2.5 py-1.5 font-medium text-white hover:bg-blue-700"
                  >
                    Copy
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
