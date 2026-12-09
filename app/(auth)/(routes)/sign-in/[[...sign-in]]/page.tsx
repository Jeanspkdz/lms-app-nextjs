"use client";

import { SignIn, useAuth, useSession } from "@clerk/nextjs";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

export default function Page() {
  const [copied, setCopied] = useState<string | null>(null);
  const [copyError, setCopyError] = useState("");
  const { isLoaded, isSignedIn } = useAuth();
  const { isLoaded: isSessionLoaded, session } = useSession();

  const copyValue = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(value);
      setCopyError("");
    } catch {
      setCopied(null);
      setCopyError("Couldn't copy. Select the credential and copy it manually.");
    }
  };

  // Sessions can exist before Clerk finishes sign-in tasks.
  if (!isLoaded || !isSessionLoaded || isSignedIn || session) return null;

  return (
    <div className="flex w-full flex-col items-center gap-4 px-4 py-8">
      <SignIn />

      <details className="group w-full max-w-[400px] overflow-hidden rounded-2xl border border-blue-200 bg-blue-50/70 text-blue-950 shadow-sm">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-2xl px-5 py-4 text-sm font-semibold transition-colors hover:bg-blue-100/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-600 [&::-webkit-details-marker]:hidden">
          <span>Want to try Learnova first?</span>
          <ChevronDown
            aria-hidden="true"
            className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180 motion-reduce:transition-none"
          />
        </summary>

        <div className="space-y-4 border-t border-blue-200/70 px-5 pb-5 pt-4 text-sm">
          <p>Use these test credentials to explore the app:</p>
          <div className="space-y-4 rounded-xl border border-blue-100 bg-white p-4 text-xs">
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="mb-1 text-xs font-medium text-slate-500">Email address</p>
                <code className="select-all break-all text-slate-900">demo@learnova.com</code>
              </div>
              <button
                type="button"
                onClick={() => copyValue("demo@learnova.com")}
                aria-label="Copy email address"
                className="min-h-9 shrink-0 rounded-lg px-2.5 py-1.5 font-medium text-blue-700 hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                {copied === "demo@learnova.com" ? "Copied" : "Copy"}
              </button>
            </div>
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="mb-1 text-xs font-medium text-slate-500">Password</p>
                <code className="select-all break-all text-slate-900">DemoAccount123!</code>
              </div>
              <button
                type="button"
                onClick={() => copyValue("DemoAccount123!")}
                aria-label="Copy password"
                className="min-h-9 shrink-0 rounded-lg px-2.5 py-1.5 font-medium text-blue-700 hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                {copied === "DemoAccount123!" ? "Copied" : "Copy"}
              </button>
            </div>
          </div>
          <p role="status" className="text-xs text-blue-900/70">
            {copyError ||
              (copied
                ? "Copied to clipboard."
                : "Copy each credential into the sign-in form above.")}
          </p>
        </div>
      </details>
    </div>
  );
}
