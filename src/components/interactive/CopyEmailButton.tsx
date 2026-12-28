"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";

interface CopyEmailButtonProps {
  email: string;
  copyLabel: string;
  copiedLabel: string;
}

export function CopyEmailButton({
  email,
  copyLabel,
  copiedLabel,
}: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored if clipboard permissions are restricted
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center gap-2 rounded-lg border border-navy/20 bg-surface-muted px-4 py-2.5 text-xs sm:text-sm font-bold text-navy hover:bg-sky-soft hover:border-sky transition-colors cursor-pointer"
    >
      {copied ? (
        <>
          <Check className="h-4 w-4 text-navy" aria-hidden="true" />
          <span>{copiedLabel}</span>
        </>
      ) : (
        <>
          <Copy className="h-4 w-4 text-navy" aria-hidden="true" />
          <span>{copyLabel}</span>
        </>
      )}
    </button>
  );
}
