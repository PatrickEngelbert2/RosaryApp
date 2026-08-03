import { ScriptureReadingBlock } from "@/components/rosary/ScriptureReadingBlock";
import type { Mystery } from "@/lib/rosary/types";

type MysteryPrayerCardProps = {
  mystery: Mystery;
  largeText?: boolean;
};

const ordinalWords = ["First", "Second", "Third", "Fourth", "Fifth"];

export function MysteryPrayerCard({ mystery, largeText = false }: MysteryPrayerCardProps) {
  const label = `${ordinalWords[mystery.number - 1] ?? `${mystery.number}th`} ${mystery.setName.replace(
    "Mysteries",
    "Mystery",
  )}`;
  const fruitLine =
    mystery.leaderFruitLine ??
    (mystery.fruitOfMystery ? `The fruit of this mystery is ${mystery.fruitOfMystery}.` : "");
  const reference = mystery.reading?.reference ?? mystery.scriptureReference;

  return (
    <article className="rounded-lg border border-blue-900/10 bg-white p-4 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-wide text-gold-500">{label}</p>
      <h2 className="mt-1 text-2xl font-semibold leading-tight text-blue-900">{mystery.title}</h2>
      {fruitLine ? <p className="mt-3 text-base leading-7 text-slate-800">{fruitLine}</p> : null}
      {mystery.reading ? (
        <div className="mt-4">
          <ScriptureReadingBlock reading={mystery.reading} largeText={largeText} />
        </div>
      ) : reference ? (
        <p className="mt-2 text-sm font-medium text-slate-600">{reference}</p>
      ) : null}
    </article>
  );
}
