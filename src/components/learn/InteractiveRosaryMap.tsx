"use client";

import Link from "next/link";
import { useId, useMemo, useState } from "react";
import {
  getNextRosaryMapPartId,
  getPreviousRosaryMapPartId,
  getRosaryMapPartById,
  rosaryMapParts,
  type RosaryMapPartId,
} from "@/content/rosary-map";

type DiagramPoint = {
  cx: number;
  cy: number;
  r: number;
};

const smallBeads: DiagramPoint[] = [
  { cx: 284, cy: 95, r: 11 },
  { cx: 246, cy: 109, r: 11 },
  { cx: 211, cy: 132, r: 11 },
  { cx: 181, cy: 162, r: 11 },
  { cx: 158, cy: 198, r: 11 },
  { cx: 145, cy: 238, r: 11 },
  { cx: 144, cy: 279, r: 11 },
  { cx: 154, cy: 319, r: 11 },
  { cx: 176, cy: 355, r: 11 },
  { cx: 205, cy: 386, r: 11 },
  { cx: 244, cy: 414, r: 11 },
  { cx: 288, cy: 430, r: 11 },
  { cx: 336, cy: 435, r: 11 },
  { cx: 384, cy: 430, r: 11 },
  { cx: 428, cy: 414, r: 11 },
  { cx: 467, cy: 386, r: 11 },
  { cx: 496, cy: 355, r: 11 },
  { cx: 518, cy: 319, r: 11 },
  { cx: 528, cy: 279, r: 11 },
  { cx: 527, cy: 238, r: 11 },
  { cx: 514, cy: 198, r: 11 },
  { cx: 491, cy: 162, r: 11 },
  { cx: 461, cy: 132, r: 11 },
  { cx: 426, cy: 109, r: 11 },
  { cx: 388, cy: 95, r: 11 },
  { cx: 321, cy: 90, r: 11 },
  { cx: 351, cy: 90, r: 11 },
  { cx: 411, cy: 101, r: 11 },
  { cx: 446, cy: 119, r: 11 },
  { cx: 478, cy: 145, r: 11 },
  { cx: 503, cy: 178, r: 11 },
  { cx: 521, cy: 216, r: 11 },
  { cx: 530, cy: 258, r: 11 },
  { cx: 526, cy: 300, r: 11 },
  { cx: 512, cy: 339, r: 11 },
  { cx: 482, cy: 374, r: 11 },
  { cx: 443, cy: 402, r: 11 },
  { cx: 398, cy: 421, r: 11 },
  { cx: 350, cy: 429, r: 11 },
  { cx: 302, cy: 425, r: 11 },
  { cx: 256, cy: 410, r: 11 },
  { cx: 216, cy: 383, r: 11 },
  { cx: 186, cy: 348, r: 11 },
  { cx: 164, cy: 308, r: 11 },
  { cx: 154, cy: 264, r: 11 },
  { cx: 158, cy: 220, r: 11 },
  { cx: 174, cy: 180, r: 11 },
  { cx: 201, cy: 146, r: 11 },
  { cx: 235, cy: 119, r: 11 },
  { cx: 273, cy: 101, r: 11 },
];

const decadeLargeBeads: DiagramPoint[] = [
  { cx: 336, cy: 86, r: 15 },
  { cx: 533, cy: 258, r: 15 },
  { cx: 443, cy: 406, r: 15 },
  { cx: 229, cy: 406, r: 15 },
  { cx: 139, cy: 258, r: 15 },
];

const openingBeads: DiagramPoint[] = [
  { cx: 336, cy: 330, r: 9 },
  { cx: 336, cy: 362, r: 9 },
  { cx: 336, cy: 394, r: 9 },
];

const mapPartLabels: Record<RosaryMapPartId, string> = {
  crucifix: "Select the Crucifix",
  "first-large-bead": "Select the first large bead",
  "opening-hail-marys": "Select the three opening Hail Mary beads",
  centerpiece: "Select the centerpiece",
  mystery: "Select the mystery announcement",
  "decade-large-bead": "Select the large beads of the decades",
  "ten-small-beads": "Select the ten Hail Mary beads of the decades",
  "between-decades": "Select the prayers between decades",
  "closing-prayers": "Select the closing prayers",
  "saint-invocations": "Select saint invocations",
};

export function InteractiveRosaryMap() {
  const [selectedPartId, setSelectedPartId] = useState<RosaryMapPartId>("crucifix");
  const selectedPart = getRosaryMapPartById(selectedPartId);
  const titleId = useId();
  const descriptionId = useId();
  const selectedIndex = useMemo(
    () => rosaryMapParts.findIndex((part) => part.id === selectedPartId),
    [selectedPartId],
  );

  function selectPart(id: RosaryMapPartId) {
    setSelectedPartId(id);
  }

  function selectFromKeyboard(
    event: React.KeyboardEvent<SVGGElement>,
    id: RosaryMapPartId,
  ) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      selectPart(id);
    }
  }

  return (
    <div className="mt-6 rounded-2xl border border-blue-900/10 bg-white p-4 shadow-sm sm:p-5 lg:p-6">
      <div className="grid gap-6 lg:grid-cols-[1.08fr_0.92fr] lg:items-start">
        <div>
          <div className="rounded-xl border border-blue-900/10 bg-cream-50 p-3 sm:p-4">
            <svg
              viewBox="0 0 672 520"
              className="h-auto w-full"
              aria-labelledby={`${titleId} ${descriptionId}`}
            >
              <title id={titleId}>Interactive Rosary map</title>
              <desc id={descriptionId}>
                A simplified Rosary diagram with selectable groups for the
                crucifix, opening beads, centerpiece, decades, mysteries,
                closing prayers, and saint invocations.
              </desc>
              <path
                d="M336 92 C206 92 136 175 136 262 C136 367 232 438 336 438 C440 438 536 367 536 262 C536 175 466 92 336 92"
                fill="none"
                stroke="#102a56"
                strokeOpacity="0.16"
                strokeWidth="8"
                strokeLinecap="round"
              />
              <path
                d="M336 276 C336 294 336 308 336 318"
                fill="none"
                stroke="#102a56"
                strokeOpacity="0.22"
                strokeWidth="5"
                strokeLinecap="round"
              />
              <path
                d="M336 408 C336 426 336 444 336 462"
                fill="none"
                stroke="#102a56"
                strokeOpacity="0.22"
                strokeWidth="5"
                strokeLinecap="round"
              />

              <InteractiveArea
                id="ten-small-beads"
                selectedPartId={selectedPartId}
                onSelect={selectPart}
                onKeyDown={selectFromKeyboard}
              >
                <rect x="122" y="75" width="428" height="380" rx="150" className="fill-transparent" />
                {smallBeads.map((bead) => (
                  <Bead
                    key={`${bead.cx}-${bead.cy}`}
                    point={bead}
                    selected={selectedPartId === "ten-small-beads"}
                    size="small"
                  />
                ))}
              </InteractiveArea>

              <InteractiveArea
                id="decade-large-bead"
                selectedPartId={selectedPartId}
                onSelect={selectPart}
                onKeyDown={selectFromKeyboard}
              >
                {decadeLargeBeads.map((bead) => (
                  <Bead
                    key={`${bead.cx}-${bead.cy}`}
                    point={bead}
                    selected={selectedPartId === "decade-large-bead"}
                    size="large"
                  />
                ))}
              </InteractiveArea>

              <InteractiveArea
                id="between-decades"
                selectedPartId={selectedPartId}
                onSelect={selectPart}
                onKeyDown={selectFromKeyboard}
              >
                <rect x="116" y="76" width="440" height="382" rx="155" className="fill-transparent" />
                {decadeLargeBeads.map((bead) => (
                  <circle
                    key={`between-${bead.cx}-${bead.cy}`}
                    cx={bead.cx}
                    cy={bead.cy}
                    r="24"
                    className={`fill-none stroke-gold-500 transition ${
                      selectedPartId === "between-decades"
                        ? "stroke-[4px] opacity-90"
                        : "stroke-[2px] opacity-25"
                    }`}
                    strokeDasharray="4 9"
                  />
                ))}
              </InteractiveArea>

              <InteractiveArea
                id="mystery"
                selectedPartId={selectedPartId}
                onSelect={selectPart}
                onKeyDown={selectFromKeyboard}
              >
                <rect
                  x="258"
                  y="145"
                  width="156"
                  height="58"
                  rx="29"
                  className={`transition ${
                    selectedPartId === "mystery"
                      ? "fill-gold-500/20 stroke-gold-500"
                      : "fill-white/80 stroke-blue-900/15"
                  }`}
                  strokeWidth="2"
                />
                <text
                  x="336"
                  y="181"
                  textAnchor="middle"
                  className="pointer-events-none fill-blue-900 text-[18px] font-bold"
                >
                  Mystery
                </text>
              </InteractiveArea>

              <InteractiveArea
                id="closing-prayers"
                selectedPartId={selectedPartId}
                onSelect={selectPart}
                onKeyDown={selectFromKeyboard}
              >
                <rect
                  x="418"
                  y="238"
                  width="152"
                  height="58"
                  rx="29"
                  className={`transition ${
                    selectedPartId === "closing-prayers"
                      ? "fill-blue-900/10 stroke-blue-900"
                      : "fill-white/70 stroke-blue-900/15"
                  }`}
                  strokeWidth="2"
                />
                <text
                  x="494"
                  y="272"
                  textAnchor="middle"
                  className="pointer-events-none fill-blue-900 text-[16px] font-bold"
                >
                  Closing
                </text>
              </InteractiveArea>

              <InteractiveArea
                id="saint-invocations"
                selectedPartId={selectedPartId}
                onSelect={selectPart}
                onKeyDown={selectFromKeyboard}
              >
                <rect
                  x="102"
                  y="238"
                  width="152"
                  height="58"
                  rx="29"
                  className={`transition ${
                    selectedPartId === "saint-invocations"
                      ? "fill-blue-900/10 stroke-blue-900"
                      : "fill-white/70 stroke-blue-900/15"
                  }`}
                  strokeWidth="2"
                />
                <text
                  x="178"
                  y="272"
                  textAnchor="middle"
                  className="pointer-events-none fill-blue-900 text-[16px] font-bold"
                >
                  Saints
                </text>
              </InteractiveArea>

              <InteractiveArea
                id="centerpiece"
                selectedPartId={selectedPartId}
                onSelect={selectPart}
                onKeyDown={selectFromKeyboard}
              >
                <circle
                  cx="336"
                  cy="262"
                  r="34"
                  className={`transition ${
                    selectedPartId === "centerpiece"
                      ? "fill-gold-500 stroke-blue-900"
                      : "fill-cream-100 stroke-blue-900"
                  }`}
                  strokeWidth="3"
                />
                <path
                  d="M336 241 L342 256 L358 256 L345 266 L350 282 L336 272 L322 282 L327 266 L314 256 L330 256 Z"
                  className={`transition ${
                    selectedPartId === "centerpiece"
                      ? "fill-blue-900"
                      : "fill-gold-500"
                  }`}
                />
              </InteractiveArea>

              <InteractiveArea
                id="opening-hail-marys"
                selectedPartId={selectedPartId}
                onSelect={selectPart}
                onKeyDown={selectFromKeyboard}
              >
                <rect x="296" y="312" width="80" height="100" rx="40" className="fill-transparent" />
                {openingBeads.map((bead) => (
                  <Bead
                    key={`${bead.cx}-${bead.cy}`}
                    point={bead}
                    selected={selectedPartId === "opening-hail-marys"}
                    size="small"
                  />
                ))}
              </InteractiveArea>

              <InteractiveArea
                id="first-large-bead"
                selectedPartId={selectedPartId}
                onSelect={selectPart}
                onKeyDown={selectFromKeyboard}
              >
                <Bead
                  point={{ cx: 336, cy: 458, r: 16 }}
                  selected={selectedPartId === "first-large-bead"}
                  size="large"
                />
              </InteractiveArea>

              <InteractiveArea
                id="crucifix"
                selectedPartId={selectedPartId}
                onSelect={selectPart}
                onKeyDown={selectFromKeyboard}
              >
                <rect x="304" y="468" width="64" height="45" rx="8" className="fill-transparent" />
                <path
                  d="M336 470 V510 M316 488 H356"
                  fill="none"
                  className={`transition ${
                    selectedPartId === "crucifix"
                      ? "stroke-gold-500"
                      : "stroke-blue-900"
                  }`}
                  strokeWidth="10"
                  strokeLinecap="round"
                />
                <path
                  d="M336 470 V510 M316 488 H356"
                  fill="none"
                  className="stroke-white/60"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </InteractiveArea>
            </svg>
          </div>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            Tap the diagram or use the list below. The groups are intentionally
            generous so you do not have to hit a tiny bead.
          </p>
        </div>

        <aside
          aria-live="polite"
          className="rounded-xl border border-blue-900/10 bg-cream-100/70 p-5"
        >
          <p className="text-sm font-semibold uppercase tracking-wide text-gold-500">
            Part {selectedIndex + 1} of {rosaryMapParts.length}
          </p>
          <h3 className="mt-2 text-2xl font-bold text-blue-900">
            {selectedPart.title}
          </h3>
          <dl className="mt-5 grid gap-4 text-slate-700">
            <ExplanationItem title="What it is" body={selectedPart.whatItIs} />
            <ExplanationItem title="Usual prayer or action" body={selectedPart.usualPrayer} />
            <ExplanationItem title="Why it matters" body={selectedPart.whyItMatters} />
            <ExplanationItem title="Standard or custom" body={selectedPart.requiredOrOptional} />
            {selectedPart.beginnerTip ? (
              <ExplanationItem title="Beginner tip" body={selectedPart.beginnerTip} />
            ) : null}
          </dl>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              className="interactive-button interactive-button-secondary inline-flex min-h-12 items-center justify-center rounded-md border border-blue-900/20 bg-white px-4 py-3 font-semibold text-blue-900 focus:outline-none focus:ring-2 focus:ring-blue-800 focus:ring-offset-2 focus:ring-offset-cream-50"
              onClick={() => selectPart(getPreviousRosaryMapPartId(selectedPartId))}
            >
              Previous part
            </button>
            <button
              type="button"
              className="interactive-button interactive-button-primary inline-flex min-h-12 items-center justify-center rounded-md bg-blue-900 px-4 py-3 font-semibold text-white focus:outline-none focus:ring-2 focus:ring-blue-800 focus:ring-offset-2 focus:ring-offset-cream-50"
              onClick={() => selectPart(getNextRosaryMapPartId(selectedPartId))}
            >
              Next part
            </button>
          </div>
        </aside>
      </div>

      <div className="mt-6">
        <h3 className="text-xl font-bold text-blue-900">Choose a part from the list</h3>
        <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
          {rosaryMapParts.map((part) => {
            const isSelected = part.id === selectedPartId;

            return (
              <button
                key={part.id}
                type="button"
                aria-pressed={isSelected}
                className={`min-h-12 rounded-lg border px-3 py-2 text-left text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-900/30 focus-visible:ring-offset-2 focus-visible:ring-offset-cream-50 ${
                  isSelected
                    ? "border-blue-900 bg-blue-900 text-white shadow-sm"
                    : "border-blue-900/10 bg-white text-blue-900 hover:border-blue-900/35 hover:bg-cream-50"
                }`}
                onClick={() => selectPart(part.id)}
              >
                {part.shortLabel}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-6 rounded-xl border border-gold-500/20 bg-cream-100/70 p-5">
        <h3 className="text-xl font-bold text-blue-900">Ready for the next step?</h3>
        <p className="mt-2 leading-7 text-slate-700">
          You do not need to memorize the map before you begin. Walk the Rosary
          can show you the next prayer and help you follow along.
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <MapLink href="/pray/custom">Pray with guidance</MapLink>
          <MapLink href="/builder">Build a simple guide</MapLink>
          <MapLink href="#welcome">Read the full beginner guide</MapLink>
        </div>
      </div>
    </div>
  );
}

type InteractiveAreaProps = {
  id: RosaryMapPartId;
  selectedPartId: RosaryMapPartId;
  children: React.ReactNode;
  onSelect: (id: RosaryMapPartId) => void;
  onKeyDown: (event: React.KeyboardEvent<SVGGElement>, id: RosaryMapPartId) => void;
};

function InteractiveArea({
  id,
  selectedPartId,
  children,
  onSelect,
  onKeyDown,
}: InteractiveAreaProps) {
  const isSelected = selectedPartId === id;

  return (
    <g
      role="button"
      tabIndex={0}
      aria-label={mapPartLabels[id]}
      aria-pressed={isSelected}
      className="cursor-pointer outline-none focus-visible:[filter:drop-shadow(0_0_0.45rem_rgb(185_137_40_/_0.85))]"
      onClick={() => onSelect(id)}
      onKeyDown={(event) => onKeyDown(event, id)}
    >
      {children}
    </g>
  );
}

function Bead({
  point,
  selected,
  size,
}: {
  point: DiagramPoint;
  selected: boolean;
  size: "small" | "large";
}) {
  return (
    <circle
      cx={point.cx}
      cy={point.cy}
      r={point.r}
      className={`transition ${
        selected
          ? "fill-gold-500 stroke-blue-900"
          : size === "large"
            ? "fill-blue-900 stroke-blue-900"
            : "fill-white stroke-blue-900"
      }`}
      strokeWidth={selected ? 4 : 2}
    />
  );
}

function ExplanationItem({ title, body }: { title: string; body: string }) {
  return (
    <div>
      <dt className="text-sm font-semibold uppercase tracking-wide text-blue-900">
        {title}
      </dt>
      <dd className="mt-1 leading-7">{body}</dd>
    </div>
  );
}

function MapLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="interactive-button interactive-button-secondary inline-flex min-h-12 items-center justify-center rounded-md border border-blue-900/20 bg-white px-4 py-3 text-center font-semibold text-blue-900 focus:outline-none focus:ring-2 focus:ring-blue-800 focus:ring-offset-2 focus:ring-offset-cream-50"
    >
      {children}
    </Link>
  );
}
