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

function areVersesConsecutive(previousVerse: string, currentVerse: string) {
  const previousNumber = Number.parseInt(previousVerse, 10);
  const currentNumber = Number.parseInt(currentVerse, 10);

  return (
    Number.isFinite(previousNumber) &&
    Number.isFinite(currentNumber) &&
    currentNumber === previousNumber + 1
  );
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
          <p
            data-scripture-passage
            className={[
              "text-slate-800",
              largeText ? "text-xl leading-9" : "text-base leading-7",
              compact ? "text-sm leading-6" : "",
            ]
              .filter(Boolean)
              .join(" ")}
          >
            {reading.verses.map((verse, index) => {
              const previousVerse = reading.verses[index - 1];
              const hasVerseGap = previousVerse
                ? !areVersesConsecutive(previousVerse.verse, verse.verse)
                : false;

              return (
                <span key={`${reading.mysteryId}-${verse.verse}`}>
                  {index > 0 && !hasVerseGap ? " " : null}
                  {hasVerseGap ? (
                    <span
                      aria-hidden="true"
                      data-verse-gap="true"
                      className="mx-2 inline-block text-slate-400"
                    >
                      …
                    </span>
                  ) : null}
                  <sup
                    data-verse-number={verse.verse}
                    className="mr-1 text-[0.7em] font-bold leading-none text-gold-500"
                  >
                    {verse.verse}
                  </sup>
                  {verse.text}
                </span>
              );
            })}
          </p>
        </div>
      </div>
    </div>
  );
}
