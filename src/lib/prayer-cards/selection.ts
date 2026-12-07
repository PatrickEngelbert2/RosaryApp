import type { DevotionalPrayer, PrayerCardCollection } from "@/lib/prayer-cards/types";

export type PrayerCardSelection = { prayerId: string; artworkId: string; largeText: boolean };
type Preferences = Pick<PrayerCardSelection, "artworkId" | "largeText">;

export function prayerCardPreferenceKey(slug: string) {
  return `walk-the-rosary:prayer-cards:v1:${slug}`;
}

export function readPrayerCardPreferences(storage: Pick<Storage, "getItem">, slug: string): Partial<Preferences> {
  try {
    const value: unknown = JSON.parse(storage.getItem(prayerCardPreferenceKey(slug)) ?? "null");
    if (!value || typeof value !== "object") return {};

    return {
      artworkId: "artworkId" in value && typeof value.artworkId === "string" ? value.artworkId : undefined,
      largeText: "largeText" in value && typeof value.largeText === "boolean" ? value.largeText : undefined,
    };
  } catch {
    return {};
  }
}

export function savePrayerCardPreferences(storage: Pick<Storage, "setItem">, slug: string, preferences: Preferences) {
  try {
    storage.setItem(prayerCardPreferenceKey(slug), JSON.stringify({
      artworkId: preferences.artworkId,
      largeText: preferences.largeText,
    }));
  } catch {
    // Prayer cards remain usable when browser storage is unavailable.
  }
}

export function resolvePrayerCardSelection(
  collection: PrayerCardCollection,
  query = new URLSearchParams(),
  preferences: Partial<Preferences> = {},
): PrayerCardSelection {
  const prayerId = collection.prayers.find(({ id }) => id === query.get("prayer"))?.id;
  const artworkId = collection.artwork.find(({ id }) => id === query.get("artwork"))?.id;
  const storedArtworkId = collection.artwork.find(({ id }) => id === preferences.artworkId)?.id;
  const text = query.get("text");

  return {
    prayerId: prayerId ?? collection.defaultPrayerId,
    artworkId: artworkId ?? storedArtworkId ?? collection.defaultArtworkId,
    largeText: text === "large" || (text !== "standard" && (preferences.largeText ?? false)),
  };
}

export function prayerCardHref(slug: string, selection?: PrayerCardSelection) {
  const path = `/prayer-cards/${slug}`;
  if (!selection) return path;

  const query = new URLSearchParams({
    prayer: selection.prayerId,
    artwork: selection.artworkId,
    text: selection.largeText ? "large" : "standard",
  });
  return `${path}?${query}`;
}

export function formatDevotionalPrayer(prayer: DevotionalPrayer) {
  return [prayer.title, ...prayer.paragraphs].join("\n\n");
}
