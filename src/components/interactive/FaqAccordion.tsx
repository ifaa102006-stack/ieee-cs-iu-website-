"use client";

import type { FaqItem, Locale } from "@/data/types";
import { pick } from "@/lib/i18n";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

interface FaqAccordionProps {
  items: FaqItem[];
  locale: Locale;
}

export function FaqAccordion({ items, locale }: FaqAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="space-y-3">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div
            key={item.id}
            className="rounded-xl border border-navy/12 bg-white overflow-hidden transition-colors"
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenId(isOpen ? null : item.id)}
              className="w-full px-5 py-4 flex items-center justify-between gap-4 text-start hover:bg-surface-muted/50 transition-colors cursor-pointer"
            >
              <span className="text-sm sm:text-base font-bold text-navy">
                {pick(item.question, locale)}
              </span>
              <span
                className={`shrink-0 rounded-md p-1 transition-colors ${
                  isOpen ? "bg-yellow text-navy" : "bg-surface-muted text-navy"
                }`}
              >
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </span>
            </button>
            {isOpen && (
              <div className="px-5 pb-5 pt-1 text-sm text-ink-muted leading-relaxed border-t border-surface-muted">
                {pick(item.answer, locale)}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
