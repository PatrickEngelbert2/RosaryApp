import type { MysteryReading } from "@/lib/rosary/types";

type ScriptureReadingBlockProps = {
  reading: MysteryReading;
  largeText?: boolean;
  compact?: boolean;
};

export function ScriptureReadingBlock({
  reading,
  largeText = false,
  compact = false,
}: ScriptureReadingBlockProps) {
  return (
    <div className="rounded-md border border-blue-900/10 bg-cream-50 p-3">
      <p className="text-xs font-semibold uppercase tracking-wide text-gold-500">Scripture</p>
      <p className="mt-1 font-semibold text-blue-900">
        {reading.reference} <span className="font-normal text-slate-600">{reading.translation}</span>
      </p>
      <div className={compact ? "mt-2 space-y-1" : "mt-3 space-y-2"}>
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
  );
}
