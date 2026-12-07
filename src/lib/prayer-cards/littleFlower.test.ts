import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import CollectionPage, { generateMetadata } from "@/app/prayer-cards/[slug]/page";
import { GreetingCard } from "@/components/prayer-cards/little-flower/LittleFlowerSurprise";
import { createPetal, RosePetals } from "@/components/prayer-cards/little-flower/RosePetals";

describe("Little Flower interaction", () => {
  it("shows a keyboard-accessible rose only on the Little Flower collection", async () => {
    const params = Promise.resolve({ slug: "st-therese-of-lisieux" });
    const page = renderToStaticMarkup(await CollectionPage({ params }));
    const john = renderToStaticMarkup(await CollectionPage({
      params: Promise.resolve({ slug: "st-john-of-the-cross" }),
    }));
    expect(page).toMatch(/<button[^>]+aria-label="Open the rose"[^>]+aria-haspopup="dialog"/);
    expect(page).toMatch(/<dialog[^>]+aria-labelledby=/);
    expect(page).not.toMatch(/For Katie|Happy Birthday/);
    expect(JSON.stringify(await generateMetadata({ params }))).not.toMatch(/Katie|Birthday/);
    expect(john).not.toContain('aria-label="Open the rose"');
  });

  it("renders only the requested greeting with a labelled close control", () => {
    const markup = renderToStaticMarkup(createElement(GreetingCard, { titleId: "greeting", onClose: () => {} }));
    const content = markup.replace(/<svg\b[\s\S]*?<\/svg>/g, "").replace(/<[^>]*>/g, "").trim();
    expect(content).toBe(
      "For KatieMay St. Thérèse shower you with roses from heaven, and may St. John of the Cross intercede for you on your birthday.May Christ draw you ever closer to His heart.Happy Birthday.",
    );
    expect(markup).toMatch(/<h2 tabindex="-1" id="greeting"/);
    expect(markup).toContain('aria-label="Close card"');
  });

  it("starts with no particles on the server or with reduced motion", () => {
    expect(renderToStaticMarkup(createElement(RosePetals, { active: true }))).toBe("");
  });

  it("assigns independent, bounded shape and movement settings to petals", () => {
    const petals = Array.from({ length: 20 }, (_, id) => createPetal(id));
    expect(new Set(petals.map(({ id }) => id)).size).toBe(20);
    expect(new Set(petals.map(({ style }) => style)).size).toBe(20);
    for (const { style, shape } of petals) {
      const properties = style as Record<string, string>;
      expect(shape).toMatch(/^M.*Z$/);
      expect(parseFloat(properties["--petal-left"])).toBeGreaterThanOrEqual(1);
      expect(parseFloat(properties["--petal-left"])).toBeLessThanOrEqual(99);
      expect(parseFloat(properties["--petal-fall"])).toBeGreaterThanOrEqual(8);
      expect(parseFloat(properties["--petal-fall"])).toBeLessThanOrEqual(16);
      expect(Math.abs(parseFloat(properties["--petal-drift"]))).toBeLessThanOrEqual(70);
    }
  });
});
