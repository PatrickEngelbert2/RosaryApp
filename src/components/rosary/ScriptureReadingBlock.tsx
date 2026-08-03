"use client";

import { useId, useState } from "react";
import type { MysteryReading } from "@/lib/rosary/types";

type ScriptureReadingBlockProps = {
  reading: MysteryReading;
  largeText?: boolean;
  compact?: boolean;
};

export function getNextScriptureReadingExpanded(isExpanded: boolean) {
  return !isExpanded;
}

export function getScriptureReadingControlLabel(isExpanded: boolean) {
  return isExpanded ? "Hide Scripture" : "Show Scripture";
}

export function ScriptureReadingBlock({
  reading,
  largeText = false,
  compact = false,
}: ScriptureReadingBlockProps) {
  const panelId = `${useId()}-scripture-reading`;
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="rounded-md border border-blue-900/10 bg-cream-50 p-3">
      <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-gold-500">Scripture</p>
          <p className="mt-1 font-semibold text-blue-900">
            {reading.reference}{" "}
            <span className="font-normal text-slate-600">{reading.translation}</span>
          </p>
        </div>
        <button
          type="button"
          aria-controls={panelId}
          aria-expanded={isExpanded}
          onClick={() => setIsExpanded(getNextScriptureReadingExpanded)}
          className="cursor-pointer rounded-md border border-blue-900/20 bg-white px-3 py-2 text-sm font-semibold text-blue-900 transition-colors duration-200 hover:border-blue-900/40 hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-900 focus-visible:ring-offset-2 active:bg-blue-100 motion-reduce:transition-none"
        >
          {getScriptureReadingControlLabel(isExpanded)}
        </button>
      </div>
      <div
        id={panelId}
        aria-hidden={!isExpanded}
        data-state={isExpanded ? "open" : "closed"}
        className={[
          "grid transition-[grid-template-rows,opacity,margin] duration-200 ease-out motion-reduce:transition-none",
          isExpanded ? "mt-3 grid-rows-[1fr] opacity-100" : "mt-0 grid-rows-[0fr] opacity-0",
        ].join(" ")}
      >
        <div className="min-h-0 overflow-hidden">
          <div className={compact ? "space-y-1" : "space-y-2"}>
            {reading.verses.map((verse) => (
              <p
                key={`${reading.mysteryId}-${verse.verse}`}
                className={[
                  "grid grid-cols-[2rem_1fr] gap-2 text-slate-800",
                  largeText ? "text-xl leading-9" : "text-base leading-7",
                  compact ? "text-sm leading-6" : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
              >
                <span className="font-semibold text-gold-500">{verse.verse}</span>
                <span>{verse.text}</span>
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
