"use client";

import { useId, useLayoutEffect, useRef, useState, type RefObject } from "react";
import { RoseBloom, RoseSprig } from "./FloralArt";
import { RosePetals } from "./RosePetals";
import styles from "./little-flower.module.css";

export function LittleFlowerSurprise() {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const titleId = useId();
  const [open, setOpen] = useState(false);

  useLayoutEffect(() => {
    const element = dialog.current;
    if (!open || !element || element.open) return;
    element.showModal();
    heading.current?.focus({ preventScroll: true });
  }, [open]);

  function afterClose() {
    if (dialog.current?.open) return;
    setOpen(false);
    trigger.current?.focus({ preventScroll: true });
  }

  return (
    <>
      <button
        ref={trigger}
        type="button"
        className={styles.trigger}
        aria-label="Open the rose"
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
      >
        <RoseBloom />
      </button>
      <RosePetals active={open} />
      <dialog ref={dialog} className={styles.dialog} aria-labelledby={titleId} onClose={afterClose}>
        {open ? (
          <GreetingCard heading={heading} titleId={titleId} onClose={() => dialog.current?.close()} />
        ) : null}
      </dialog>
    </>
  );
}

export function GreetingCard({
  heading,
  titleId,
  onClose,
}: {
  heading?: RefObject<HTMLHeadingElement | null>;
  titleId: string;
  onClose: () => void;
}) {
  return (
    <div className={styles.card}>
      <RoseSprig className={styles.topSprig} />
      <RoseSprig className={styles.bottomSprig} />
      <button type="button" className={styles.close} aria-label="Close card" onClick={onClose}>
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
          <path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </button>
      <h2 ref={heading} tabIndex={-1} id={titleId} className={styles.title}>For Katie</h2>
      <p>
        May St. Thérèse shower you with roses from heaven,<br className={styles.verseBreak} />{" "}
        and may St. John of the Cross intercede for you on your birthday.
      </p>
      <p>May Christ draw you ever closer to His heart.</p>
      <p className={styles.wish}><strong>Happy Birthday.</strong></p>
    </div>
  );
}
