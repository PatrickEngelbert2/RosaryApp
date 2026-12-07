"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from "react";
import styles from "./little-flower.module.css";

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

function subscribeToMotionPreference(onChange: () => void) {
  const query = window.matchMedia(reducedMotionQuery);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

const petalShapes = [
  "M4 5C8 0 13 4 17 3c8-2 13 2 13 8 0 8-8 17-16 20C8 29 2 20 2 14c0-4 0-7 2-9Z",
  "M3 8c4-6 9-3 14-5 6-2 13 0 13 7 1 6-3 10-9 14-3 2-5 4-7 7C7 28 1 21 1 15c0-3 0-5 2-7Z",
  "M5 5c3-4 9-1 13-2 6-2 12 2 12 8 0 8-5 16-14 20-4-4-7-4-11-10C1 15 2 8 5 5Z",
];
const petalColors = ["#d48a9f", "#b6617d", "#e8a7b6", "#efc0ca", "#f9ecd9"];

type Petal = ReturnType<typeof createPetal>;

function between(min: number, max: number) {
  return min + Math.random() * (max - min);
}

export function createPetal(id: number) {
  const duration = between(8, 16);
  const drift = between(20, 70) * (Math.random() < 0.5 ? -1 : 1);
  const direction = Math.random() < 0.5 ? -1 : 1;
  return {
    id,
    shape: petalShapes[Math.floor(Math.random() * petalShapes.length)],
    style: {
      "--petal-left": `${between(1, 99)}%`,
      "--petal-size": `${between(11, 27)}px`,
      "--petal-fall": `${duration}s`,
      "--petal-drift": `${drift}px`,
      "--petal-sway-time": `${between(2.8, 6)}s`,
      "--petal-spin-time": `${between(4.5, 9)}s`,
      "--petal-tilt": `${between(-180, 180)}deg`,
      "--petal-turn": `${direction * 360}deg`,
      "--petal-opacity": between(0.62, 0.95),
      "--petal-color": petalColors[Math.floor(Math.random() * petalColors.length)],
    } as CSSProperties,
  };
}

export function RosePetals({ active }: { active: boolean }) {
  const reducedMotion = useSyncExternalStore(
    subscribeToMotionPreference,
    () => window.matchMedia(reducedMotionQuery).matches,
    () => true,
  );

  return reducedMotion ? null : <FallingPetals active={active} />;
}

function FallingPetals({ active }: { active: boolean }) {
  const nextId = useRef(0);
  const [petals, setPetals] = useState<Petal[]>([]);

  useEffect(() => {
    if (!active) return;

    const narrow = window.matchMedia("(max-width: 639px)");
    let timer: number;

    function emit() {
      if (!document.hidden) {
        const petal = createPetal(nextId.current++);
        setPetals((current) => current.length < 40 ? [...current, petal] : current);
      }
      timer = window.setTimeout(emit, narrow.matches ? between(660, 990) : between(380, 630));
    }

    timer = window.setTimeout(emit, 0);
    return () => window.clearTimeout(timer);
  }, [active]);

  if (petals.length === 0) return null;

  return (
    <div className={styles.petalLayer} aria-hidden="true">
      {petals.map(({ id, shape, style }) => (
        <span
          key={id}
          className={styles.descent}
          style={style}
          onAnimationEnd={(event) => {
            if (event.target === event.currentTarget) {
              setPetals((current) => current.filter((petal) => petal.id !== id));
            }
          }}
        >
          <span className={styles.sway}>
            <span className={styles.tumble}>
              <svg viewBox="0 0 32 33" focusable="false">
                <path fill="currentColor" d={shape} />
                <path d="M12 29c7-5 12-11 13-20-4 5-8 4-13 4-2 5-2 11 0 16Z" fill="#712946" opacity=".14" />
                <path d="M5 9c4-4 7 0 12-2 3-1 5-2 8 0M8 12c0 6 2 10 5 14" fill="none" stroke="#fff4ec" strokeWidth="1.3" strokeLinecap="round" opacity=".4" />
              </svg>
            </span>
          </span>
        </span>
      ))}
    </div>
  );
}
