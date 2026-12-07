"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { PrayerCardArtwork } from "@/components/prayer-cards/PrayerCardArtwork";
import {
  formatDevotionalPrayer,
  prayerCardHref,
  readPrayerCardPreferences,
  resolvePrayerCardSelection,
  savePrayerCardPreferences,
  type PrayerCardSelection,
} from "@/lib/prayer-cards/selection";
import type { PrayerCardCollection } from "@/lib/prayer-cards/types";
import styles from "./prayer-cards.module.css";

function browserPreferences(slug: string) {
  try {
    return readPrayerCardPreferences(window.localStorage, slug);
  } catch {
    return {};
  }
}

export function PrayerCardReader({ collection }: { collection: PrayerCardCollection }) {
  const [selection, setSelection] = useState(() => resolvePrayerCardSelection(collection));
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [status, setStatus] = useState("");
  const [manualCopy, setManualCopy] = useState<{ label: string; value: string }>();
  const artwork = collection.artwork.find(({ id }) => id === selection.artworkId) ?? collection.artwork[0];
  const prayer = collection.prayers.find(({ id }) => id === selection.prayerId) ?? collection.prayers[0];

  useEffect(() => {
    let mounted = true;
    function readSelection() {
      const query = new URLSearchParams(window.location.search);
      const preferences = browserPreferences(collection.slug);
      queueMicrotask(() => {
        if (mounted) setSelection(resolvePrayerCardSelection(collection, query, preferences));
      });
    }

    readSelection();
    window.addEventListener("popstate", readSelection);
    return () => {
      mounted = false;
      window.removeEventListener("popstate", readSelection);
    };
  }, [collection]);

  function updateSelection(change: Partial<PrayerCardSelection>) {
    const next = { ...selection, ...change };
    setSelection(next);
    setStatus("");
    setManualCopy(undefined);

    if (change.artworkId !== undefined || change.largeText !== undefined) {
      try {
        savePrayerCardPreferences(window.localStorage, collection.slug, next);
      } catch {
        // Accessing localStorage itself can throw when storage is blocked.
      }
    }

    const url = new URL(window.location.href);
    if (change.prayerId !== undefined) url.searchParams.set("prayer", next.prayerId);
    if (change.artworkId !== undefined && url.searchParams.has("artwork")) {
      url.searchParams.set("artwork", next.artworkId);
    }
    if (change.largeText !== undefined && url.searchParams.has("text")) {
      url.searchParams.set("text", next.largeText ? "large" : "standard");
    }
    window.history.replaceState(null, "", url);
  }

  async function copy(value: string, label: string, success: string) {
    setStatus("");
    setManualCopy(undefined);
    try {
      await navigator.clipboard.writeText(value);
      setStatus(success);
    } catch {
      setManualCopy({ label, value });
      setStatus("Automatic copying is unavailable. You can copy the text below.");
    }
  }

  async function shareCard() {
    const url = new URL(prayerCardHref(collection.slug, selection), window.location.origin).href;
    setStatus("");
    setManualCopy(undefined);
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ title: `${prayer.title} | Walk the Rosary`, url });
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") return;
      }
    }
    await copy(url, "Prayer card link", "Prayer card link copied.");
  }

  return (
    <>
      <article className={styles.card} aria-labelledby="devotional-prayer-title">
        <div className={styles.illustration}>
          <figure className={styles.portrait}>
            <PrayerCardArtwork artwork={artwork} sizes="(max-width: 639px) 125px, (max-width: 767px) 170px, 300px" />
          </figure>
          <div className={styles.artActions}>
            {collection.subtitle ? <p className={styles.portraitCaption}>{collection.subtitle}</p> : null}
            <button
              type="button"
              className={styles.control}
              aria-expanded={galleryOpen}
              aria-controls="devotional-artwork-gallery"
              onClick={() => setGalleryOpen(!galleryOpen)}
            >
              Change artwork
            </button>
          </div>
          <fieldset id="devotional-artwork-gallery" hidden={!galleryOpen} className={styles.gallery}>
            <legend>Choose artwork</legend>
            {galleryOpen ? artworkOptions() : null}
          </fieldset>
        </div>

        <div className={styles.reader}>
          <label className={styles.kicker} htmlFor="devotional-prayer">Choose a prayer</label>
          <select
            id="devotional-prayer"
            className={styles.select}
            value={selection.prayerId}
            onChange={(event) => updateSelection({ prayerId: event.target.value })}
          >
            {collection.prayers.map((option) => <option key={option.id} value={option.id}>{option.title}</option>)}
          </select>
          <div className={styles.prayerHeading}>
            <h2 id="devotional-prayer-title">{prayer.title}</h2>
            <p>{prayer.description}</p>
          </div>
          <div className={styles.toolbar} role="group" aria-label="Prayer card controls">
            <button type="button" className={styles.control} aria-pressed={selection.largeText} onClick={() => updateSelection({ largeText: !selection.largeText })}>
              Large text
            </button>
            <button type="button" className={styles.control} onClick={() => void copy(formatDevotionalPrayer(prayer), "Prayer text", "Prayer copied.")}>
              Copy prayer
            </button>
            <button type="button" className={styles.control} onClick={() => void shareCard()}>
              Share card
            </button>
          </div>
          <p className={styles.status} role="status">{status}</p>
          {manualCopy ? (
            <label className={styles.manualCopy}>
              {manualCopy.label}
              <textarea readOnly value={manualCopy.value} rows={3} onFocus={(event) => event.currentTarget.select()} />
            </label>
          ) : null}
          <div className={selection.largeText ? styles.largePrayer : styles.prayer} id="devotional-prayer-text">
            {prayer.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
          {prayer.afterPrayer ? (
            <p className={styles.continue}><Link href={prayer.afterPrayer.href}>{prayer.afterPrayer.text}</Link></p>
          ) : null}
        </div>
      </article>

      <details className={styles.disclosure}>
        <summary>Artwork and prayer sources</summary>
        <div className={styles.sourceGrid}>
          <div>
            <h3>{artwork.title}{artwork.year ? `, ${artwork.year}` : ""}</h3>
            <p>{artwork.credit}. {artwork.licenseUrl ? <a href={artwork.licenseUrl}>{artwork.license}</a> : artwork.license}.</p>
            {artwork.sources.map((source) => <p key={source.href}><a href={source.href}>{source.label}</a></p>)}
          </div>
          <div>
            <h3>{prayer.title}</h3>
            <p>
              {prayer.source.author}.
              {prayer.source.translator ? ` Translated by ${prayer.source.translator}.` : ""}
            </p>
            <p>
              <cite>{prayer.source.publication}</cite> ({prayer.source.publisher}, {prayer.source.year}),
              pp. {prayer.source.printedPages}.
            </p>
            <p>{prayer.source.rightsNote}</p>
            {prayer.source.note ? <p>{prayer.source.note}</p> : null}
            <p><a href={prayer.source.url}>View the original scan</a></p>
          </div>
        </div>
      </details>
    </>
  );

  function artworkOptions() {
    return collection.artwork.map((option) => (
      <label key={option.id} className={styles.artOption}>
        <input
          type="radio"
          name="devotional-artwork"
          value={option.id}
          checked={option.id === selection.artworkId}
          onChange={() => updateSelection({ artworkId: option.id })}
        />
        <PrayerCardArtwork artwork={option} sizes="46px" decorative />
        <span>
          <strong>{option.title}</strong>
          <small>{option.credit}{option.year ? ` · ${option.year}` : ""}</small>
        </span>
      </label>
    ));
  }
}
