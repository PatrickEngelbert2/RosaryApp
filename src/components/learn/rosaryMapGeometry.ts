import type { RosaryMapPartId } from "@/content/rosary-map";

export type RosaryMapPoint = {
  cx: number;
  cy: number;
  r: number;
};

export type RosaryMapHitBox = {
  x: number;
  y: number;
  width: number;
  height: number;
  rx: number;
};

type QuadraticSegment = {
  id: string;
  start: RosaryMapPoint;
  control: RosaryMapPoint;
  end: RosaryMapPoint;
};

export type DecadeBeadGroup = QuadraticSegment & {
  mapPartId: Extract<RosaryMapPartId, "ten-small-beads">;
  beads: RosaryMapPoint[];
  path: string;
};

export const decadeBeadsPerGroup = 10;

export const decadeLargeBeads = [
  { cx: 320, cy: 465, r: 16, mapPartId: "decade-large-bead" },
  { cx: 120, cy: 320, r: 16, mapPartId: "decade-large-bead" },
  { cx: 185, cy: 105, r: 16, mapPartId: "decade-large-bead" },
  { cx: 455, cy: 105, r: 16, mapPartId: "decade-large-bead" },
  { cx: 520, cy: 320, r: 16, mapPartId: "decade-large-bead" },
] as const satisfies ReadonlyArray<
  RosaryMapPoint & {
    mapPartId: Extract<RosaryMapPartId, "decade-large-bead">;
  }
>;

const decadeSegments = [
  {
    id: "first-decade",
    start: decadeLargeBeads[0],
    control: { cx: 190, cy: 470, r: 0 },
    end: decadeLargeBeads[1],
  },
  {
    id: "second-decade",
    start: decadeLargeBeads[1],
    control: { cx: 102, cy: 205, r: 0 },
    end: decadeLargeBeads[2],
  },
  {
    id: "third-decade",
    start: decadeLargeBeads[2],
    control: { cx: 320, cy: 32, r: 0 },
    end: decadeLargeBeads[3],
  },
  {
    id: "fourth-decade",
    start: decadeLargeBeads[3],
    control: { cx: 538, cy: 205, r: 0 },
    end: decadeLargeBeads[4],
  },
  {
    id: "fifth-decade",
    start: decadeLargeBeads[4],
    control: { cx: 450, cy: 470, r: 0 },
    end: decadeLargeBeads[0],
  },
] as const satisfies ReadonlyArray<QuadraticSegment>;

export const openingOurFatherBead = {
  cx: 320,
  cy: 800,
  r: 17,
  mapPartId: "first-large-bead",
} as const satisfies RosaryMapPoint & {
  mapPartId: Extract<RosaryMapPartId, "first-large-bead">;
};

export const openingTransitionLargeBead = {
  cx: 320,
  cy: 620,
  r: 16,
  mapPartId: "decade-large-bead",
} as const satisfies RosaryMapPoint & {
  mapPartId: Extract<RosaryMapPartId, "decade-large-bead">;
};

export const openingHailMaryBeads = [
  { cx: 320, cy: 670, r: 10 },
  { cx: 320, cy: 710, r: 10 },
  { cx: 320, cy: 750, r: 10 },
] as const satisfies ReadonlyArray<RosaryMapPoint>;

export const centerpiecePoint = {
  cx: 320,
  cy: 535,
  r: 46,
  mapPartId: "centerpiece",
} as const satisfies RosaryMapPoint & {
  mapPartId: Extract<RosaryMapPartId, "centerpiece">;
};

export const crucifixHitBox = {
  x: 278,
  y: 830,
  width: 84,
  height: 64,
  rx: 12,
  mapPartId: "crucifix",
} as const satisfies RosaryMapHitBox & {
  mapPartId: Extract<RosaryMapPartId, "crucifix">;
};

export const rosaryLoopPath = [
  `M${decadeLargeBeads[0].cx} ${decadeLargeBeads[0].cy}`,
  ...decadeSegments.map(
    (segment) =>
      `Q${segment.control.cx} ${segment.control.cy} ${segment.end.cx} ${segment.end.cy}`,
  ),
].join(" ");

export const decadeBeadGroups: ReadonlyArray<DecadeBeadGroup> =
  decadeSegments.map((segment) => ({
    ...segment,
    mapPartId: "ten-small-beads",
    path: getQuadraticPath(segment),
    beads: getDecadeBeads(segment),
  }));

export function getTotalDecadeBeadCount(
  groups: ReadonlyArray<DecadeBeadGroup> = decadeBeadGroups,
): number {
  return groups.reduce((total, group) => total + group.beads.length, 0);
}

function getDecadeBeads(segment: QuadraticSegment): RosaryMapPoint[] {
  return Array.from({ length: decadeBeadsPerGroup }, (_, index) => {
    const point = getQuadraticPoint(
      segment,
      (index + 1.4) / (decadeBeadsPerGroup + 1.8),
    );

    return {
      ...point,
      r: 7.5,
    };
  });
}

function getQuadraticPath(segment: QuadraticSegment): string {
  return `M${segment.start.cx} ${segment.start.cy} Q${segment.control.cx} ${segment.control.cy} ${segment.end.cx} ${segment.end.cy}`;
}

function getQuadraticPoint(segment: QuadraticSegment, t: number): RosaryMapPoint {
  const inverse = 1 - t;

  return {
    cx:
      inverse * inverse * segment.start.cx +
      2 * inverse * t * segment.control.cx +
      t * t * segment.end.cx,
    cy:
      inverse * inverse * segment.start.cy +
      2 * inverse * t * segment.control.cy +
      t * t * segment.end.cy,
    r: 0,
  };
}
