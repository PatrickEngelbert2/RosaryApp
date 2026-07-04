"use client";

import Link from "next/link";
import { useId, useMemo, useState } from "react";
import type { KeyboardEvent, ReactNode } from "react";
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

type DecadeSegment = {
  id: string;
  d: string;
};

const decadeSegments: DecadeSegment[] = [
  {
    id: "upper-left",
    d: "M306 84 C238 88 178 127 143 188",
  },
  {
    id: "left-lower",
    d: "M122 247 C111 328 142 408 207 456",
  },
  {
    id: "lower",
    d: "M251 482 C297 505 343 505 389 482",
  },
  {
    id: "right-lower",
    d: "M433 456 C498 408 529 328 518 247",
  },
  {
    id: "upper-right",
    d: "M497 188 C462 127 402 88 334 84",
  },
];

const decadeLargeBeads: DiagramPoint[] = [
  { cx: 320, cy: 84, r: 16 },
  { cx: 526, cy: 220, r: 16 },
  { cx: 415, cy: 470, r: 16 },
  { cx: 225, cy: 470, r: 16 },
  { cx: 114, cy: 220, r: 16 },
];

const openingBeads: DiagramPoint[] = [
  { cx: 320, cy: 586, r: 10 },
  { cx: 320, cy: 625, r: 10 },
  { cx: 320, cy: 664, r: 10 },
];

const mapPartLabels: Record<RosaryMapPartId, string> = {
  crucifix: "Select the Crucifix",
  "first-large-bead": "Select the first large bead",
  "opening-hail-marys": "Select the three opening Hail Mary beads",
  centerpiece: "Select the centerpiece",
  mystery: "Select the mystery announcement",
  "decade-large-bead": "Select the large beads of the decades",
  "ten-small-beads": "Select the decade bead segments",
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
    event: KeyboardEvent<SVGGElement>,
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
              viewBox="0 0 640 780"
              className="h-auto w-full"
              aria-labelledby={`${titleId} ${descriptionId}`}
            >
              <title id={titleId}>Interactive Rosary map</title>
              <desc id={descriptionId}>
                A simplified Rosary diagram with a crucifix, opening strand,
                centerpiece, five-decade loop, large beads, decade segments,
                and related prayer custom callouts.
              </desc>

              <path
                d="M320 84 C190 88 104 196 114 320 C124 448 229 512 320 512 C411 512 516 448 526 320 C536 196 450 88 320 84"
                fill="none"
                className="pointer-events-none stroke-blue-900/15"
                strokeWidth="10"
                strokeLinecap="round"
              />
              <path
                d="M320 542 V706"
                fill="none"
                className="pointer-events-none stroke-blue-900/20"
                strokeWidth="7"
                strokeLinecap="round"
              />
              <path
                d="M320 512 C320 523 320 532 320 542"
                fill="none"
                className="pointer-events-none stroke-blue-900/20"
                strokeWidth="7"
                strokeLinecap="round"
              />

              <InteractiveArea
                id="ten-small-beads"
                selectedPartId={selectedPartId}
                onSelect={selectPart}
                onKeyDown={selectFromKeyboard}
              >
                {decadeSegments.map((segment) => (
                  <DecadeArc
                    key={segment.id}
                    segment={segment}
                    selected={selectedPartId === "ten-small-beads"}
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

              <ConnectorLine x1={444} y1={142} x2={492} y2={98} />
              <InteractiveArea
                id="mystery"
                selectedPartId={selectedPartId}
                onSelect={selectPart}
                onKeyDown={selectFromKeyboard}
              >
                <CalloutChip
                  x={478}
                  y={58}
                  width={124}
                  label="Mystery"
                  selected={selectedPartId === "mystery"}
                />
              </InteractiveArea>

              <ConnectorLine x1={526} y1={220} x2={585} y2={214} />
              <InteractiveArea
                id="between-decades"
                selectedPartId={selectedPartId}
                onSelect={selectPart}
                onKeyDown={selectFromKeyboard}
              >
                <CalloutChip
                  x={548}
                  y={228}
                  width={86}
                  label="Between"
                  selected={selectedPartId === "between-decades"}
                />
              </InteractiveArea>

              <ConnectorLine x1={374} y1={530} x2={514} y2={556} />
              <InteractiveArea
                id="closing-prayers"
                selectedPartId={selectedPartId}
                onSelect={selectPart}
                onKeyDown={selectFromKeyboard}
              >
                <CalloutChip
                  x={506}
                  y={566}
                  width={104}
                  label="Closing"
                  selected={selectedPartId === "closing-prayers"}
                />
              </InteractiveArea>

              <ConnectorLine x1={266} y1={530} x2={168} y2={556} />
              <InteractiveArea
                id="saint-invocations"
                selectedPartId={selectedPartId}
                onSelect={selectPart}
                onKeyDown={selectFromKeyboard}
              >
                <CalloutChip
                  x={42}
                  y={566}
                  width={132}
                  label="Optional saints"
                  selected={selectedPartId === "saint-invocations"}
                />
              </InteractiveArea>

              <InteractiveArea
                id="centerpiece"
                selectedPartId={selectedPartId}
                onSelect={selectPart}
                onKeyDown={selectFromKeyboard}
              >
                <circle
                  cx="320"
                  cy="532"
                  r="46"
                  className="fill-transparent"
                />
                <path
                  d="M320 498 C345 498 365 517 365 540 C365 566 343 581 320 594 C297 581 275 566 275 540 C275 517 295 498 320 498 Z"
                  className={`transition group-hover:stroke-gold-500 ${
                    selectedPartId === "centerpiece"
                      ? "fill-gold-500/20 stroke-gold-500"
                      : "fill-white stroke-blue-900"
                  }`}
                  strokeWidth="3"
                />
                <path
                  d="M320 516 V573 M297 545 H343"
                  fill="none"
                  className={`transition ${
                    selectedPartId === "centerpiece"
                      ? "stroke-blue-900"
                      : "stroke-gold-500"
                  }`}
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </InteractiveArea>

              <InteractiveArea
                id="opening-hail-marys"
                selectedPartId={selectedPartId}
                onSelect={selectPart}
                onKeyDown={selectFromKeyboard}
              >
                <rect x="274" y="562" width="92" height="124" rx="46" className="fill-transparent" />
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
                  point={{ cx: 320, cy: 704, r: 17 }}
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
                <rect x="278" y="720" width="84" height="56" rx="12" className="fill-transparent" />
                <path
                  d="M320 724 V770 M295 746 H345"
                  fill="none"
                  className={`transition group-hover:stroke-gold-500 ${
                    selectedPartId === "crucifix"
                      ? "stroke-gold-500"
                      : "stroke-blue-900"
                  }`}
                  strokeWidth="11"
                  strokeLinecap="round"
                />
                <path
                  d="M320 724 V770 M295 746 H345"
                  fill="none"
                  className="stroke-white/70"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </InteractiveArea>
            </svg>
          </div>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            Tap a bead group or callout, or use the list below. Each decade
            segment represents ten Hail Mary beads without crowding the map.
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
  children: ReactNode;
  onSelect: (id: RosaryMapPartId) => void;
  onKeyDown: (event: KeyboardEvent<SVGGElement>, id: RosaryMapPartId) => void;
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
      data-map-control={id}
      aria-label={mapPartLabels[id]}
      aria-pressed={isSelected}
      className="group cursor-pointer outline-none focus-visible:[filter:drop-shadow(0_0_0.45rem_rgb(185_137_40_/_0.9))]"
      onClick={() => onSelect(id)}
      onKeyDown={(event) => onKeyDown(event, id)}
    >
      {children}
    </g>
  );
}

function DecadeArc({
  segment,
  selected,
}: {
  segment: DecadeSegment;
  selected: boolean;
}) {
  return (
    <>
      <path
        d={segment.d}
        fill="none"
        className="stroke-transparent"
        strokeWidth="48"
        strokeLinecap="round"
      />
      <path
        d={segment.d}
        fill="none"
        className={selected ? "stroke-gold-500/50" : "stroke-transparent"}
        strokeWidth={selected ? 22 : 0}
        strokeLinecap="round"
        strokeDasharray="1 17"
      />
      <path
        d={segment.d}
        fill="none"
        className={`transition group-hover:stroke-gold-500 ${
          selected ? "stroke-blue-900" : "stroke-blue-900"
        }`}
        strokeWidth={selected ? 8 : 7}
        strokeLinecap="round"
        strokeDasharray="1 17"
      />
      {selected ? (
        <path
          d={segment.d}
          fill="none"
          className="stroke-gold-500"
          strokeWidth="18"
          strokeLinecap="round"
          strokeDasharray="1 17"
        />
      ) : null}
    </>
  );
}

function ConnectorLine({
  x1,
  y1,
  x2,
  y2,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}) {
  return (
    <path
      d={`M${x1} ${y1} C${(x1 + x2) / 2} ${y1}, ${(x1 + x2) / 2} ${y2}, ${x2} ${y2}`}
      fill="none"
      className="pointer-events-none stroke-blue-900/20"
      strokeWidth="2"
      strokeLinecap="round"
    />
  );
}

function CalloutChip({
  x,
  y,
  width,
  label,
  selected,
}: {
  x: number;
  y: number;
  width: number;
  label: string;
  selected: boolean;
}) {
  return (
    <>
      <rect
        x={x - 8}
        y={y - 8}
        width={width + 16}
        height="60"
        rx="26"
        className="fill-transparent"
      />
      <rect
        x={x}
        y={y}
        width={width}
        height="44"
        rx="22"
        className={`transition group-hover:stroke-gold-500 ${
          selected
            ? "fill-blue-900 stroke-gold-500"
            : "fill-white stroke-blue-900/20"
        }`}
        strokeWidth={selected ? 3 : 2}
      />
      <text
        x={x + width / 2}
        y={y + 28}
        textAnchor="middle"
        className={`pointer-events-none text-[15px] font-bold ${
          selected ? "fill-white" : "fill-blue-900"
        }`}
      >
        {label}
      </text>
    </>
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
    <>
      <circle
        cx={point.cx}
        cy={point.cy}
        r={size === "large" ? 30 : 22}
        className="fill-transparent"
      />
      <circle
        cx={point.cx}
        cy={point.cy}
        r={point.r}
        className={`transition group-hover:stroke-gold-500 ${
          selected
            ? "fill-gold-500 stroke-blue-900"
            : size === "large"
              ? "fill-blue-900 stroke-blue-900"
              : "fill-white stroke-blue-900"
        }`}
        strokeWidth={selected ? 4 : 2}
      />
      {selected ? (
        <circle
          cx={point.cx}
          cy={point.cy}
          r={point.r + 8}
          className="fill-none stroke-gold-500/55"
          strokeWidth="3"
        />
      ) : null}
    </>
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
  children: ReactNode;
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
