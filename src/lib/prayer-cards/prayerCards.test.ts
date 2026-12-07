import { readFileSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import PrayerCardsPage from "@/app/prayer-cards/page";
import CollectionPage, { generateMetadata, generateStaticParams } from "@/app/prayer-cards/[slug]/page";
import { getPrayerCardCollection, prayerCardCollections } from "@/content/prayer-cards/collections";
import { stJohnOfTheCross } from "@/content/prayer-cards/st-john-of-the-cross";
import { stTherese } from "@/content/prayer-cards/st-therese";
import {
  formatDevotionalPrayer,
  prayerCardHref,
  prayerCardPreferenceKey,
  readPrayerCardPreferences,
  resolvePrayerCardSelection,
  savePrayerCardPreferences,
} from "@/lib/prayer-cards/selection";

describe("Prayer Cards catalog", () => {
  it("publishes unique slugs and valid defaults with real local images and rights records", () => {
    const slugs = prayerCardCollections.map(({ slug }) => slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const collection of prayerCardCollections) {
      for (const items of [collection.artwork, collection.prayers]) {
        expect(new Set(items.map(({ id }) => id)).size).toBe(items.length);
        expect(items.every(({ id }) => /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id))).toBe(true);
      }
      expect(collection.artwork.some(({ id }) => id === collection.defaultArtworkId)).toBe(true);
      expect(collection.prayers.some(({ id }) => id === collection.defaultPrayerId)).toBe(true);
      for (const item of collection.artwork) {
        expect(item.imagePath).toMatch(/^\/prayer-cards\/[\w/-]+\.(?:jpg|png)$/);
        const image = readFileSync(`public${item.imagePath}`);
        expect(image.subarray(0, item.imagePath.endsWith(".jpg") ? 3 : 8).toString("hex"))
          .toBe(item.imagePath.endsWith(".jpg") ? "ffd8ff" : "89504e470d0a1a0a");
        expect(item.width * item.height).toBeGreaterThan(0);
        expect(item.alt && item.credit && item.license && item.modifications).toBeTruthy();
        if (item.rights !== "ai-generated") expect(item.sources.length).toBeGreaterThan(0);
        if (item.rights === "cc-by-sa-4.0") expect(item.licenseUrl).toBe("https://creativecommons.org/licenses/by-sa/4.0/");
        if (item.rights === "cc0") expect(item.licenseUrl).toBe("https://creativecommons.org/publicdomain/zero/1.0/");
      }
      for (const { source } of collection.prayers) {
        expect(source.author && source.publication && source.publisher && source.printedPages && source.rightsNote).toBeTruthy();
        expect(new URL(source.url).protocol).toBe("https:");
      }
    }
  });

  it("publishes St. John's two complete prayers with Lewis's translation credit", () => {
    expect(stJohnOfTheCross.prayers.map(({ id, source, paragraphs }) => [id, source.printedPages, paragraphs.length])).toEqual([
      ["prayer-of-the-enamoured-soul", "248–250", 5],
      ["prayer-for-light-and-love", "185–186", 1],
    ]);
    for (const prayer of stJohnOfTheCross.prayers) {
      expect(prayer.source).toMatchObject({ translator: "David Lewis", year: 1919, rights: "us-public-domain" });
      expect(formatDevotionalPrayer(prayer)).toBe([prayer.title, ...prayer.paragraphs].join("\n\n"));
    }
  });

  it("includes only the three verified prayers, with their complete paragraphs and printed pages", () => {
    expect(stTherese.prayers.map(({ id, source, paragraphs }) => [id, source.printedPages, paragraphs.length])).toEqual([
      ["traditional-prayer", "38–39", 1],
      ["love-of-god", "35", 2],
      ["spiritual-blessings", "14–17", 4],
    ]);
    for (const prayer of stTherese.prayers) {
      expect(prayer.source).toMatchObject({ year: 1925, rights: "us-public-domain", url: expect.stringContaining("005457174.pdf") });
      expect(formatDevotionalPrayer(prayer)).toBe([prayer.title, ...prayer.paragraphs].join("\n\n"));
      expect(prayer.paragraphs.every((text) => text.length > 50 && !/placeholder|permission pending/i.test(text))).toBe(true);
    }
  });

  it("links the library to both collections and renders clean attribution links", async () => {
    const slug = stTherese.slug;
    const params = Promise.resolve({ slug });
    const library = renderToStaticMarkup(createElement(PrayerCardsPage));
    const collection = renderToStaticMarkup(await CollectionPage({ params }));
    const johnParams = Promise.resolve({ slug: stJohnOfTheCross.slug });
    const john = renderToStaticMarkup(await CollectionPage({ params: johnParams }));
    expect(prayerCardCollections.map((card) => card.slug)).toEqual([stTherese.slug, stJohnOfTheCross.slug]);
    expect(library).toContain('href="/prayer-cards/st-therese-of-lisieux"');
    expect(generateStaticParams()).toContainEqual({ slug });
    expect(await generateMetadata({ params })).toMatchObject({ title: "St. Thérèse of Lisieux Prayer Cards" });
    expect(collection).toContain("Traditional Prayer to the Little Flower");
    expect(collection).toContain('aria-pressed="false"');
    expect(library).toContain('href="/prayer-cards/st-john-of-the-cross"');
    expect(generateStaticParams()).toContainEqual({ slug: stJohnOfTheCross.slug });
    expect(await generateMetadata({ params: johnParams })).toMatchObject({ title: "St. John of the Cross Prayer Cards" });
    expect(john).toContain("The Mystical Doctor");
    expect(john).toContain("Prayer of the Enamoured Soul");
    expect(john).toContain("Translated by David Lewis");
    expect(john).toContain("Change artwork");
    for (const markup of [library, collection, john]) {
      expect(markup).not.toMatch(/Original JPEG retained|Web delivery uses|\[[^\]]+\]\(https?:\/\//);
    }
    expect(collection).toContain('<a href="https://creativecommons.org/licenses/by-sa/4.0/">Creative Commons Attribution-ShareAlike 4.0 International</a>');
    expect(getPrayerCardCollection("missing")).toBeUndefined();
    await expect(CollectionPage({ params: Promise.resolve({ slug: "missing" }) })).rejects.toThrow(/404/);
  });
});

describe("Prayer Card selections", () => {
  it("uses defaults and recovers from invalid saved values and queries", () => {
    expect(resolvePrayerCardSelection(stTherese, new URLSearchParams("prayer=missing&artwork=missing&text=unknown"), {
      artworkId: "obsolete",
    })).toEqual({ prayerId: "traditional-prayer", artworkId: "mehoffer-1929", largeText: false });
    expect(readPrayerCardPreferences({ getItem: () => "{" }, stTherese.slug)).toEqual({});
  });

  it("keeps prayer and artwork changes independent and round-trips each shared selection", () => {
    for (const collection of prayerCardCollections) {
      for (const prayer of collection.prayers) {
        for (const artwork of collection.artwork) {
          const selection = { prayerId: prayer.id, artworkId: artwork.id, largeText: true };
          const url = new URL(prayerCardHref(collection.slug, selection), "https://example.test");
          expect(url.pathname).toBe(`/prayer-cards/${collection.slug}`);
          expect(resolvePrayerCardSelection(collection, url.searchParams, {
            artworkId: collection.defaultArtworkId,
            largeText: false,
          })).toEqual(selection);
        }
      }
    }
  });

  it("persists artwork and text size per collection and lets valid URL choices override them", () => {
    const values = new Map<string, string>();
    const storage = {
      getItem: (key: string) => values.get(key) ?? null,
      setItem: (key: string, value: string) => { values.set(key, value); },
    };
    savePrayerCardPreferences(storage, stTherese.slug, { artworkId: "heavenly-roses", largeText: true });
    expect(values.has(prayerCardPreferenceKey(stTherese.slug))).toBe(true);
    expect(readPrayerCardPreferences(storage, "other-collection")).toEqual({});
    savePrayerCardPreferences(storage, stJohnOfTheCross.slug, { artworkId: "vision-la-fosse", largeText: false });
    expect(resolvePrayerCardSelection(stJohnOfTheCross, undefined, readPrayerCardPreferences(storage, stJohnOfTheCross.slug))).toEqual({
      prayerId: "prayer-of-the-enamoured-soul", artworkId: "vision-la-fosse", largeText: false,
    });
    const preferences = readPrayerCardPreferences(storage, stTherese.slug);
    expect(resolvePrayerCardSelection(stTherese, new URLSearchParams("prayer=love-of-god"), preferences)).toEqual({
      prayerId: "love-of-god", artworkId: "heavenly-roses", largeText: true,
    });
    expect(resolvePrayerCardSelection(stTherese, new URLSearchParams("artwork=historical-1915&text=standard"), preferences)).toEqual({
      prayerId: "traditional-prayer", artworkId: "historical-1915", largeText: false,
    });
  });
});
