import { describe, expect, it } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import {
  beginnerFaqs,
  beginnerHomeSection,
  beginnerPageSections,
  beginnerResourceLink,
  beginnerRosaryRoute,
  beginnerStartLinks,
} from "@/content/beginner-rosary";
import {
  formatMysteryReadingForCard,
  formatMysteryReadingText,
  ignatiusRsv2ceUrl,
  mysteryReadings,
  rsv2ceCopyrightNotice,
  totalMysteryReadingVerseCount,
} from "@/content/mystery-readings";
import { mysteriesById, mysterySets } from "@/content/mysteries";
import { prayersById } from "@/content/prayers";
import {
  getNextRosaryMapPartId,
  getPreviousRosaryMapPartId,
  getRosaryMapPartById,
  rosaryMapParts,
} from "@/content/rosary-map";
import {
  builtInMysterySetGuideIds,
  createBuiltInMysterySetRosaryConfigs,
  isBuiltInMysterySetRosaryConfig,
  resolveInitialPrayConfig,
} from "@/lib/rosary/todaysRosary";
import { todaysRosaryReadHref, todaysRosaryStepHref } from "@/lib/rosary/todaysRosaryRoutes";
import {
  centerpiecePoint,
  crucifixHitBox,
  decadeBeadGroups,
  decadeBeadsPerGroup,
  decadeLargeBeads,
  getTotalDecadeBeadCount,
  openingHailMaryBeads,
  openingOurFatherBead,
  openingTransitionLargeBead,
} from "@/components/learn/rosaryMapGeometry";
import { buildRosaryFlow } from "@/lib/rosary/buildRosaryFlow";
import { normalizeGuideCardLayoutOptions } from "@/lib/rosary/cardUtils";
import { appendCommonSaintInvocations, commonSaintInvocations } from "@/lib/rosary/commonSaintInvocations";
import { createDefaultUserConfigFromTemplate, normalizePrayerLanguageById } from "@/lib/rosary/configUtils";
import {
  clampPrayerStepIndex,
  createPrayerSteps,
  getNextPrayerStepIndex,
  getPreviousPrayerStepIndex,
} from "@/lib/rosary/createPrayerSteps";
import {
  defaultEasyGuideAnswers,
  buildDefaultEasyGuideName,
  createUserRosaryConfigFromWizardAnswers,
} from "@/lib/rosary/easyGuideBuilder";
import { findBestMatchingPrayerStepIndex } from "@/lib/rosary/prayerStepMatching";
import {
  commonLeaderNoteTemplates,
  getMissingCommonLeaderNoteTemplates,
} from "@/lib/rosary/leaderNoteTemplates";
import {
  addMissingCommonLeaderNotesToConfig,
  deleteLeaderNoteFromConfig,
  formatLeaderNoteStatus,
  getActiveLeaderNotesForBuilder,
  getLeaderNotesForBuilder,
  getMissingCommonLeaderNoteTemplatesForConfig,
  updateLeaderNoteInConfig,
} from "@/lib/rosary/leaderNotes";
import {
  buildMysterySummary,
  generateGuideCardsFromConfig,
  getRelevantGuidePrayerOptions,
} from "@/lib/rosary/generateGuideCards";
import { Rsv2ceCopyrightNotice } from "@/components/common/Rsv2ceCopyrightNotice";
import {
  getNextScriptureReadingExpanded,
  getScriptureReadingControlLabel,
  ScriptureReadingBlock,
} from "@/components/rosary/ScriptureReadingBlock";
import {
  deleteGuideFlowItem,
  moveGuideFlowItem,
  reorderGuideFlowItem,
  setGuideFlowItemFullText,
  setGuideFlowItemText,
  setGuideFlowItemTitle,
} from "@/lib/rosary/guideFlowEdits";
import { GUIDE_CARD_LAYOUTS } from "@/lib/rosary/guideCardLayouts";
import {
  getGuideCardBlockKey,
  packGuideCardBlocksByHeight,
} from "@/lib/rosary/measuredGuideCardLayout";
import {
  createGuideBackupFile,
  createGuideBackupFilename,
  parseGuideBackupJson,
  prepareGuideBackupImport,
  validateGuideBackupFile,
} from "@/lib/rosary/guideBackups";
import {
  createGuideCardCustomItem,
  findDuplicateIds,
  getVisibleEditableItemIds,
  insertEditableItemAfter,
  insertEditableItemRelative,
  moveEditableItem,
  reorderEditableItem,
} from "@/lib/rosary/guideCardCustomizations";
import { getMobileGuideCardActionItems } from "@/lib/rosary/mobileGuideCardActions";
import {
  getCompactPrayerText,
  getFullPrayerTextForCards,
  getPrayerLanguage,
  getPrayerVariant,
} from "@/lib/rosary/prayerText";
import {
  saintDirectory,
  searchSaintDirectory,
} from "@/lib/rosary/saintDirectory";
import {
  addCommonSaintInvocations,
  addManualSaintInvocation,
  getSaintInvocationNames,
  normalizeSaintInvocations,
  removeSaintInvocation,
  setSelectedSaintInvocationIds,
} from "@/lib/rosary/saintInvocations";
import {
  createStoredCollection,
  normalizeStoredGuideCardCustomizations,
  normalizeStoredGuideCardLayoutOptions,
  normalizeStoredRosaryConfigs,
} from "@/lib/rosary/storageSchema";
import type {
  CustomGuidance,
  GeneratedGuideCard,
  GuideCardBlock,
  GuideCardCustomization,
  GuideCardSide,
  PrayerStep,
  PrayerId,
  PrayerLanguage,
  UserRosaryConfig,
} from "@/lib/rosary/types";

const fixedDate = new Date("2026-06-26T12:00:00-05:00");
const testedPrayerIds: PrayerId[] = [
  "sign-of-the-cross",
  "apostles-creed",
  "our-father",
  "hail-mary",
  "glory-be",
  "fatima-prayer",
  "hail-holy-queen",
  "closing-prayer",
  "memorare",
  "st-michael-prayer",
];

const knownStaticRoutes = new Set([
  "/",
  "/builder",
  "/cards",
  "/lead",
  "/learn/rosary",
  "/pray/custom",
  "/prayers",
  "/resources",
]);

function routeWithoutHash(href: string): string {
  return href.split(/[?#]/)[0] || "#";
}

function isKnownRouteOrPageAnchor(href: string): boolean {
  if (href.startsWith("#")) {
    return true;
  }

  return knownStaticRoutes.has(routeWithoutHash(href));
}

describe("beginner Rosary onboarding content", () => {
  it("exposes a homepage beginner path with valid calls to action", () => {
    expect(beginnerHomeSection.title).toBe("New to the Rosary?");
    expect(beginnerHomeSection.body).toContain("You are welcome here");
    expect(beginnerHomeSection.ctas.map((cta) => cta.label)).toEqual([
      "What is the Rosary?",
      "Pray your first Rosary",
      "Learn the parts",
    ]);
    expect(beginnerHomeSection.ctas.every((cta) => isKnownRouteOrPageAnchor(cta.href))).toBe(true);
    expect(beginnerHomeSection.ctas.some((cta) => cta.href === "/learn/rosary#parts")).toBe(true);
    expect(beginnerHomeSection.ctas.some((cta) => /bead-map|interactive/i.test(cta.href))).toBe(false);
    expect(beginnerHomeSection.ctas.find((cta) => cta.label === "Pray your first Rosary")?.href).toBe(
      todaysRosaryStepHref,
    );
    expect(beginnerHomeSection.paths.map((path) => path.title)).toEqual([
      "I'm new",
      "I want to pray",
      "I'm leading a group",
    ]);
    expect(beginnerHomeSection.paths.find((path) => path.title === "I want to pray")?.href).toBe(
      todaysRosaryStepHref,
    );
  });

  it("keeps the beginner page concise and covers required first-time reader topics", () => {
    const sectionTitles = beginnerPageSections.map((section) => section.title);
    const pageText = beginnerPageSections
      .flatMap((section) => [section.title, ...section.body])
      .join(" ");

    expect(beginnerRosaryRoute).toBe("/learn/rosary");
    expect(sectionTitles).toEqual([
      "You are welcome here",
      "The Rosary in 60 seconds",
      "What happens during a Rosary?",
      "What are the mysteries?",
      "Why are there repeated prayers?",
      "Do I need physical beads?",
      "Can non-Catholics follow along or pray it?",
      "What if I do not know the prayers?",
    ]);
    expect(pageText).toContain("five decades");
    expect(pageText).toContain("meditate on the life of Jesus with Mary");
    expect(pageText).toContain("worship belongs to God alone");
    expect(pageText).toContain("Rosary beads help you keep your place, but they are not required");
    expect(pageText).toContain("The repeated prayers help you slow down");
  });

  it("includes beginner FAQ, Rosary map data, and Start here links without dead feature routes", () => {
    expect(beginnerFaqs.map((faq) => faq.question)).toEqual([
      "Do I have to be Catholic to pray the Rosary?",
      "Is praying the Rosary worshiping Mary?",
      "Why do Catholics repeat the Hail Mary so many times?",
      "What if I lose my place?",
      "Do I need Rosary beads?",
      "What if my group includes prayers I do not know?",
      "Can I just listen the first time?",
    ]);
    expect(beginnerFaqs.find((faq) => faq.question.includes("worshiping Mary"))?.answer).toContain(
      "Catholics worship God alone",
    );
    expect(rosaryMapParts.map((part) => part.id)).toEqual([
      "crucifix",
      "first-large-bead",
      "opening-hail-marys",
      "centerpiece",
      "mystery",
      "decade-large-bead",
      "ten-small-beads",
      "between-decades",
      "closing-prayers",
      "saint-invocations",
    ]);
    expect(beginnerStartLinks.every((link) => isKnownRouteOrPageAnchor(link.href))).toBe(true);
    expect(beginnerStartLinks.map((link) => link.href)).toEqual([
      todaysRosaryStepHref,
      "/builder",
      "#parts",
    ]);
    expect(beginnerResourceLink.href).toBe(beginnerRosaryRoute);
  });

  it("keeps interactive Rosary map parts complete, unique, and navigable", () => {
    const ids = rosaryMapParts.map((part) => part.id);

    expect(new Set(ids).size).toBe(ids.length);
    expect(
      rosaryMapParts.every(
        (part) =>
          part.id &&
          part.title &&
          part.shortLabel &&
          part.whatItIs &&
          part.usualPrayer &&
          part.whyItMatters &&
          part.requiredOrOptional,
      ),
    ).toBe(true);
    expect(rosaryMapParts.some((part) => part.id === "saint-invocations")).toBe(true);
    expect(getRosaryMapPartById("mystery").whatItIs).toContain("not a bead");
    expect(getRosaryMapPartById("mystery").whyItMatters).toContain("meditation on Christ");
    expect(getRosaryMapPartById("closing-prayers").whatItIs).toContain("closing custom");
    expect(getRosaryMapPartById("saint-invocations").requiredOrOptional).toContain("Optional");
    expect(getRosaryMapPartById("saint-invocations").beginnerTip).toContain(
      "Catholics worship God alone",
    );
    expect(getNextRosaryMapPartId("crucifix")).toBe("first-large-bead");
    expect(getPreviousRosaryMapPartId("crucifix")).toBe("saint-invocations");
    expect(getNextRosaryMapPartId("saint-invocations")).toBe("crucifix");
    expect(getPreviousRosaryMapPartId("not-a-part")).toBe("crucifix");
  });

  it("keeps the interactive Rosary map bead structure accurate", () => {
    expect(decadeBeadGroups).toHaveLength(5);
    expect(decadeBeadGroups.every((group) => group.beads.length === decadeBeadsPerGroup)).toBe(true);
    expect(getTotalDecadeBeadCount()).toBe(50);
    expect(decadeLargeBeads).toHaveLength(4);
    expect(decadeLargeBeads.every((bead) => bead.mapPartId === "decade-large-bead")).toBe(true);
    expect(openingOurFatherBead.mapPartId).toBe("first-large-bead");
    expect(openingTransitionLargeBead.mapPartId).toBe("decade-large-bead");
    expect(decadeLargeBeads.length + 1).toBe(5);
    expect(openingHailMaryBeads).toHaveLength(3);
    expect(centerpiecePoint.mapPartId).toBe("centerpiece");
    expect(crucifixHitBox.mapPartId).toBe("crucifix");
    expect(decadeBeadGroups.every((group) => group.mapPartId === "ten-small-beads")).toBe(true);
    expect(decadeLargeBeads.map((bead) => `${bead.cx},${bead.cy}`)).not.toContain(
      `${centerpiecePoint.cx},${centerpiecePoint.cy}`,
    );
    expect(decadeBeadGroups[0].start).toBe(centerpiecePoint);
    expect(decadeBeadGroups[decadeBeadGroups.length - 1].end).toBe(centerpiecePoint);
    expect(openingTransitionLargeBead.cy).toBeGreaterThan(centerpiecePoint.cy);
    expect(openingTransitionLargeBead.cy).toBeLessThan(openingHailMaryBeads[0].cy);
  });

  it("creates exactly four built-in mystery-set Rosaries and labels today's set without a duplicate", () => {
    const date = new Date("2026-07-07T12:00:00-05:00");
    const configs = createBuiltInMysterySetRosaryConfigs(date);

    expect(todaysRosaryReadHref).toBe("/pray/custom?guide=today");
    expect(todaysRosaryStepHref).toBe("/pray/custom?guide=today&mode=step");
    expect(configs).toHaveLength(4);
    expect(configs.map((config) => config.id)).toEqual([
      "builtin-sorrowful",
      "builtin-joyful",
      "builtin-luminous",
      "builtin-glorious",
    ]);
    expect(new Set(configs.map((config) => config.id)).size).toBe(4);
    expect(configs[0].name).toBe("Today’s Rosary — Sorrowful Mysteries");
    expect(configs.map((config) => config.name)).not.toContain("Sorrowful Mysteries");
    expect(configs.map((config) => config.selectedMysterySetId).sort()).toEqual([
      "glorious",
      "joyful",
      "luminous",
      "sorrowful",
    ]);
    expect(configs.every(isBuiltInMysterySetRosaryConfig)).toBe(true);
  });

  it("keeps the standard built-in prayer configuration for every mystery set", () => {
    const configs = createBuiltInMysterySetRosaryConfigs(new Date("2026-07-07T12:00:00-05:00"));

    for (const config of configs) {
      const flow = buildRosaryFlow(config);
      const steps = createPrayerSteps(config, { repeatedPrayerMode: "group" });
      const prayerIds = flow.flatMap((step) => (step.prayer ? [step.prayer.id] : []));

      expect(config.id).toBe(builtInMysterySetGuideIds[config.selectedMysterySetId]);
      expect(config.mysterySetMode).toBe("manual");
      expect(config.preferences.showRepeatedPrayersIndividually).toBe(false);
      expect(config.preferences.showLeaderNotes).toBe(false);
      expect(config.preferences.includeScriptureReadings).toBe(true);
      expect(config.saintInvocations.enabled).toBe(false);
      expect(config.customGuidance).toEqual([]);
      expect(config.selectedClosingPrayerIds).toEqual(["hail-holy-queen", "closing-prayer"]);
      expect(prayerIds).toContain("hail-holy-queen");
      expect(prayerIds).toContain("closing-prayer");
      expect(prayerIds).not.toContain("memorare");
      expect(prayerIds).not.toContain("st-michael-prayer");
      expect(flow.some((step) => step.leaderOnly)).toBe(false);
      expect(flow.some((step) => step.id === "saint-invocations")).toBe(false);
      expect(steps.some((step) => step.type === "repeated-prayer" && step.repeatCount === 10)).toBe(true);
    }
  });

  it("resolves default, direct built-in, and saved-guide Pray requests without collisions", () => {
    const configs = createBuiltInMysterySetRosaryConfigs(new Date("2026-07-07T12:00:00-05:00"));
    const savedGuide = createTestGuide({ id: "saved-parish-guide", name: "Saved Parish Guide" });
    const defaultSelection = resolveInitialPrayConfig({
      params: new URLSearchParams("guide=today&mode=step"),
      builtInConfigs: configs,
      savedConfigs: [savedGuide],
      activeConfig: savedGuide,
    });

    expect(defaultSelection.id).toBe("builtin-sorrowful");
    for (const config of configs) {
      expect(
        resolveInitialPrayConfig({
          params: new URLSearchParams(`guide=${config.id}`),
          builtInConfigs: configs,
          savedConfigs: [savedGuide],
          activeConfig: savedGuide,
        }).id,
      ).toBe(config.id);
    }
    expect(
      resolveInitialPrayConfig({
        params: new URLSearchParams("guide=saved-parish-guide"),
        builtInConfigs: configs,
        savedConfigs: [savedGuide],
      }),
    ).toBe(savedGuide);
  });
});

describe("RSV2CE mystery readings", () => {
  it("keeps the authorized reading data complete, exact, and under the permission limit", () => {
    const requiredNotice =
      "Scripture quotations are from the Revised Standard Version of the Bible—Second Catholic Edition (Ignatius Edition), copyright © 2006 National Council of the Churches of Christ in the United States of America. Used by permission. All rights reserved.";
    const pericopeHeadings = [
      "The Resurrection of Jesus",
      "The Coming of the Holy Spirit",
      "The Transfiguration",
      "The Crucifixion of Jesus",
      "The Woman and the Dragon",
    ];
    const verseText = mysteryReadings
      .flatMap((reading) => reading.verses.map((verse) => verse.text))
      .join(" ");

    expect(mysteryReadings).toHaveLength(20);
    expect(new Set(mysteryReadings.map((reading) => reading.mysteryId)).size).toBe(20);
    expect(totalMysteryReadingVerseCount).toBe(64);
    expect(totalMysteryReadingVerseCount).toBeLessThan(500);
    expect(rsv2ceCopyrightNotice).toBe(requiredNotice);
    expect(ignatiusRsv2ceUrl).toBe("https://ignatius.com/books/bibles-bible-resources/rsv2ce/");

    mysteryReadings.forEach((reading) => {
      expect(reading.reference).toBeTruthy();
      expect(reading.title).toBeTruthy();
      expect(reading.translation).toBe("RSV2CE");
      expect(reading.source).toBe("Ignatius Edition");
      expect(reading.verseCount).toBe(reading.verses.length);
      expect(reading.verses.every((verse) => verse.verse.trim() && verse.text.trim())).toBe(true);
      expect(reading.verses.some((verse) => /placeholder/i.test(verse.text))).toBe(false);
    });

    pericopeHeadings.forEach((heading) => {
      expect(verseText).not.toContain(heading);
    });
    expect(mysteriesById.eucharist.reading?.verses.find((verse) => verse.verse === "20")?.text).toBe(
      "And likewise the cup after supper, saying, “This cup which is poured out for you is the new covenant in my blood.",
    );
    expect(mysteriesById.resurrection.reading?.verses.find((verse) => verse.verse === "5")?.text).toBe(
      "and as they were frightened and bowed their faces to the ground, the men said to them, “Why do you seek the living among the dead? He is not here, but has risen.",
    );
    expect(mysteriesById["carrying-cross"].reading?.verses.find((verse) => verse.verse === "17")?.text).toContain(
      "Gol′gotha.",
    );
  });

  it("maps every mystery set to the expected reading references", () => {
    const expectedReferencesBySet = {
      joyful: ["Luke 1:30-33, 38", "Luke 1:41-45", "Luke 2:6-7, 10-11", "Luke 2:22, 25, 34-35", "Luke 2:46-49"],
      luminous: ["Matthew 3:16-17", "John 2:3-5, 11", "Mark 1:14-15", "Matthew 17:1-2, 5", "Luke 22:19-20"],
      sorrowful: ["Luke 22:41-44", "John 19:1", "Matthew 27:28-30", "John 19:16-17", "Luke 23:44-46"],
      glorious: ["Luke 24:1-6", "Acts 1:9-11", "Acts 2:1-4", "Luke 1:48-49", "Revelation 12:1"],
    };
    const mappedMysteries = mysterySets.flatMap((set) =>
      set.mysteries.map((mystery) => ({ mystery, setId: set.id })),
    );

    expect(mappedMysteries).toHaveLength(20);
    mappedMysteries.forEach(({ mystery, setId }) => {
      expect(mystery.reading?.mysteryId).toBe(mystery.id);
      expect(mystery.reading?.mysterySet).toBe(setId);
      expect(mystery.reading?.mysteryNumber).toBe(mystery.number);
    });
    mysterySets.forEach((set) => {
      expect(set.mysteries.map((mystery) => mystery.reading?.reference)).toEqual(
        expectedReferencesBySet[set.id],
      );
    });
  });

  it("includes readings in Today's Rosary while preserving the simple default prayer shape", () => {
    const config = createBuiltInMysterySetRosaryConfigs()[0];
    const flow = buildRosaryFlow(config);
    const mysterySteps = flow.filter((step) => step.mystery);
    const expectedReferences = mysterySets
      .find((set) => set.id === config.selectedMysterySetId)
      ?.mysteries.map((mystery) => mystery.reading?.reference);

    expect(config.preferences.includeScriptureReadings).toBe(true);
    expect(mysterySteps).toHaveLength(5);
    expect(mysterySteps.map((step) => step.mystery?.reading?.reference)).toEqual(expectedReferences);
    expect(mysterySteps.every((step) => step.mystery?.reading?.verses.length)).toBe(true);
    expect(flow.some((step) => step.leaderOnly)).toBe(false);
    expect(flow.some((step) => step.id === "saint-invocations")).toBe(false);
  });

  it("surfaces readings in Custom Pray and can hide them from a guide preference", () => {
    const baseGuide = createTestGuide();
    const readingGuide = createTestGuide({
      preferences: {
        ...baseGuide.preferences,
        includeScriptureReadings: true,
      },
    });
    const hiddenGuide = createTestGuide({
      preferences: {
        ...baseGuide.preferences,
        includeScriptureReadings: false,
      },
    });
    const visibleMysteryStep = buildRosaryFlow(readingGuide).find((step) => step.mystery?.id === "agony-in-garden");
    const hiddenMysteryStep = buildRosaryFlow(hiddenGuide).find((step) => step.mystery?.id === "agony-in-garden");

    expect(visibleMysteryStep?.mystery?.reading?.reference).toBe("Luke 22:41-44");
    expect(formatMysteryReadingText(visibleMysteryStep!.mystery!.reading!)).toContain(
      "41. And he withdrew from them about a stone’s throw",
    );
    expect(hiddenMysteryStep?.mystery?.reading).toBeUndefined();
  });

  it("adds readings to step-by-step mystery steps without changing repeated-prayer behavior", () => {
    const config = createTestGuide();
    const groupedSteps = createPrayerSteps(config, { repeatedPrayerMode: "group" });
    const countedSteps = createPrayerSteps(config, { repeatedPrayerMode: "count" });
    const groupedMystery = groupedSteps.find((step) => step.type === "mystery" && step.mysteryId === "agony-in-garden");

    expect(groupedMystery?.scriptureReading?.reference).toBe("Luke 22:41-44");
    expect(formatMysteryReadingText(groupedMystery!.scriptureReading!)).toContain(
      "42. “Father, if thou art willing, remove this cup from me",
    );
    expect(groupedSteps.some((step) => step.type === "repeated-prayer" && step.repeatCount === 10)).toBe(true);
    expect(
      countedSteps.some(
        (step) => step.prayerId === "hail-mary" && step.decadeIndex === 1 && step.repeatIndex === 4,
      ),
    ).toBe(true);
  });

  it("shows readings in builder preview data without letting preview edits mutate canonical text", () => {
    const config = createTestGuide();
    const mysteryStep = buildRosaryFlow(config).find((step) => step.mystery?.id === "agony-in-garden");
    const canonicalFirstVerse = mysteriesById["agony-in-garden"].reading?.verses[0].text;
    const editedConfig = createTestGuide({
      guideFlowEdits: setGuideFlowItemText(undefined, mysteryStep?.id ?? "", "Edited mystery announcement."),
    });
    const editedStep = buildRosaryFlow(editedConfig).find((step) => step.id === mysteryStep?.id);

    expect(mysteryStep?.mystery?.reading?.reference).toBe("Luke 22:41-44");
    expect(mysteryStep?.mystery?.reading?.verses[0].text).toBe(canonicalFirstVerse);
    expect(editedStep?.text).toBe("Edited mystery announcement.");
    expect(mysteriesById["agony-in-garden"].reading?.verses[0].text).toBe(canonicalFirstVerse);
  });

  it("keeps Guide Card readings opt-in and includes the required print notice when selected", () => {
    const config = createTestGuide();
    const referenceOnly = generateGuideCardsFromConfig(
      config,
      { cardSize: "full-1", cardCount: 1, includeScriptureReadings: false },
      fixedDate,
    );
    const withReadings = generateGuideCardsFromConfig(
      config,
      { cardSize: "full-1", cardCount: 1, includeScriptureReadings: true },
      fixedDate,
    );
    const referenceOnlyText = generatedText(referenceOnly.cards[0]);
    const withReadingsText = generatedText(withReadings.cards[0]);

    expect(referenceOnly.includesScriptureReadings).toBe(false);
    expect(referenceOnlyText).toContain("Scripture: Luke 22:41-44.");
    expect(referenceOnlyText).not.toContain("41. And he withdrew from them about a stone’s throw");
    expect(withReadings.includesScriptureReadings).toBe(true);
    expect(withReadingsText).toContain(rsv2ceCopyrightNotice);
    expect(withReadingsText).toContain(formatMysteryReadingForCard(mysteriesById["agony-in-garden"].reading!));
    expect(buildMysterySummary(mysterySets.find((set) => set.id === "sorrowful")!, true)[0].text).toContain(
      "41. And he withdrew from them about a stone’s throw",
    );
  });

  it("renders the digital notice with the exact notice string and Ignatius link target", () => {
    const notice = Rsv2ceCopyrightNotice({}) as {
      props: {
        children: unknown;
        "aria-label": string;
      };
    };
    const children = Array.isArray(notice.props.children) ? notice.props.children : [notice.props.children];
    const link = children.find(
      (child): child is { props: { href: string; children: string } } =>
        typeof child === "object" &&
        child !== null &&
        "props" in child &&
        (child as { props?: { href?: string } }).props?.href === ignatiusRsv2ceUrl,
    );

    expect(notice.props["aria-label"]).toBe(rsv2ceCopyrightNotice);
    expect(link?.props.href).toBe(ignatiusRsv2ceUrl);
    expect(link?.props.children).toBe("Ignatius Edition");
  });

  it("collapses Scripture readings by default and toggles the disclosure state", () => {
    const reading = mysteriesById["agony-in-garden"].reading!;
    const markup = renderToStaticMarkup(createElement(ScriptureReadingBlock, { reading }));
    const controlsId = markup.match(/aria-controls="([^"]+)"/)?.[1];

    expect(markup).toContain("Luke 22:41-44");
    expect(markup).toContain("RSV2CE");
    expect(controlsId).toBeTruthy();
    expect(markup).toContain(`id="${controlsId}"`);
    expect(markup).toContain("aria-expanded=\"false\"");
    expect(markup).toContain("aria-hidden=\"true\"");
    expect(markup).toContain("data-state=\"closed\"");
    expect(markup).toContain("Show Scripture");
    expect(markup).not.toContain("Hide Scripture");
    expect(markup).toContain("cursor-pointer");
    expect(markup).toContain("focus-visible:ring-2");
    expect(markup).toContain("motion-reduce:transition-none");
    expect(markup).toContain(reading.verses[0].text);
    expect(getScriptureReadingControlLabel(getNextScriptureReadingExpanded(false))).toBe("Hide Scripture");
    expect(getScriptureReadingControlLabel(getNextScriptureReadingExpanded(true))).toBe("Show Scripture");
  });

  it("renders Scripture as flowing text with inline verse numbers and gaps for skipped verses", () => {
    const annunciation = mysteriesById.annunciation.reading!;
    const visitation = mysteriesById.visitation.reading!;
    const annunciationMarkup = renderToStaticMarkup(createElement(ScriptureReadingBlock, { reading: annunciation }));
    const visitationMarkup = renderToStaticMarkup(createElement(ScriptureReadingBlock, { reading: visitation }));
    const largeTextMarkup = renderToStaticMarkup(
      createElement(ScriptureReadingBlock, { reading: annunciation, largeText: true }),
    );
    const passageMarkup = annunciationMarkup.match(/<p data-scripture-passage="true"[^>]*>(.*?)<\/p>/)?.[1];

    expect(passageMarkup).toBeTruthy();
    expect(passageMarkup).not.toContain("<p");
    expect(annunciationMarkup).not.toContain("grid-cols-[2rem_1fr]");
    expect((passageMarkup?.match(/<sup/g) ?? []).length).toBe(annunciation.verses.length);
    expect(passageMarkup).toContain('data-verse-number="30"');
    expect(passageMarkup).toContain('data-verse-gap="true"');
    expect(passageMarkup).toMatch(/data-verse-gap="true"[^>]*>…<\/span><sup[^>]*data-verse-number="38"/);
    expect(visitationMarkup).not.toContain('data-verse-gap="true"');
    expect(largeTextMarkup).toContain("text-xl leading-9");
    for (const verse of annunciation.verses) {
      expect(passageMarkup).toContain(verse.text);
    }
  });
});

describe("prayer language resolution", () => {
  it("defaults missing or invalid language settings to English", () => {
    expect(getPrayerLanguage("hail-mary")).toBe("en");
    expect(getPrayerLanguage("hail-mary", { "hail-mary": "la" })).toBe("la");
    expect(getPrayerLanguage("hail-mary", { "hail-mary": "es" })).toBe("es");
    expect(
      normalizePrayerLanguageById({ "our-father": "es", "hail-mary": "bad" } as unknown as Partial<
        Record<PrayerId, PrayerLanguage>
      >),
    ).toEqual({
      "our-father": "es",
      "hail-mary": "en",
    });
    expect(normalizePrayerLanguageById({ "not-a-prayer": "la" } as Record<string, "la">)).toEqual({});
  });

  it("renders mixed English, Latin, and Spanish in the same guide flow", () => {
    const config = createTestGuide({
      prayerLanguageById: {
        "our-father": "la",
        "hail-mary": "es",
        "fatima-prayer": "en",
      },
    });
    const flow = buildRosaryFlow(config);

    expect(flow.some((step) => step.title === "Pater Noster" && step.text?.includes("Pater noster"))).toBe(true);
    expect(flow.some((step) => step.title === "Ave María" && step.text?.includes("Dios te salve, María"))).toBe(true);
    expect(flow.some((step) => step.title === "Fatima Prayer" && step.text?.includes("O my Jesus"))).toBe(true);
  });

  it("resolves short and full prayer text from the selected language", () => {
    const hailMary = prayersById["hail-mary"];
    const fatimaPrayer = prayersById["fatima-prayer"];

    expect(getCompactPrayerText(fatimaPrayer, "la")).toBe("O mi Iesu...");
    expect(getCompactPrayerText(fatimaPrayer, "es")).toBe("Oh Jesús mío...");
    expect(getFullPrayerTextForCards(hailMary, "la")).toContain("Ave Maria, gratia plena");
    expect(getFullPrayerTextForCards(hailMary, "es")).toContain("Dios te salve, María");
    expect(getCompactPrayerText(hailMary, "en")).toContain("Hail Mary");
    expect(getFullPrayerTextForCards(hailMary, "en")).toContain("Hail Mary, full of grace");
  });

  it("uses compact English card incipits for common repeated prayers", () => {
    expect(getCompactPrayerText(prayersById["our-father"], "en")).toBe("Our Father...");
    expect(getCompactPrayerText(prayersById["hail-mary"], "en")).toBe("Hail Mary...");
    expect(getCompactPrayerText(prayersById["glory-be"], "en")).toBe("Glory be...");
    expect(getCompactPrayerText(prayersById["fatima-prayer"], "en")).toBe("O my Jesus...");
    expect(getCompactPrayerText(prayersById["hail-holy-queen"], "en")).toBe(
      "Hail, holy Queen, Mother of mercy...",
    );
    expect(getCompactPrayerText(prayersById["memorare"], "en")).toBe(
      "Remember, O most gracious Virgin Mary...",
    );
    expect(getCompactPrayerText(prayersById["st-michael-prayer"], "en")).toBe(
      "St. Michael the Archangel...",
    );
  });

  it.each(testedPrayerIds)("%s has short/full English, Latin, and Spanish text", (prayerId) => {
    const prayer = prayersById[prayerId];

    expect(getCompactPrayerText(prayer, "en")).toBeTruthy();
    expect(getFullPrayerTextForCards(prayer, "en")).toBeTruthy();
    expect(getCompactPrayerText(prayer, "la")).toBeTruthy();
    expect(getFullPrayerTextForCards(prayer, "la")).toBeTruthy();
    expect(getPrayerVariant(prayer, "la").language).toBe("la");
    expect(getCompactPrayerText(prayer, "es")).toBeTruthy();
    expect(getFullPrayerTextForCards(prayer, "es")).toBeTruthy();
    expect(getPrayerVariant(prayer, "es").language).toBe("es");
  });
});

describe("guide creation and builder output", () => {
  it("custom-builder-style config can represent per-prayer language choices", () => {
    const config = createTestGuide({
      prayerLanguageById: {
        "our-father": "la",
        "hail-mary": "es",
      },
    });

    expect(config.prayerLanguageById?.["our-father"]).toBe("la");
    expect(getPrayerLanguage("hail-mary", config.prayerLanguageById)).toBe("es");
  });

  it("easy builder defaults remain English and produce stable non-empty names", () => {
    const result = createUserRosaryConfigFromWizardAnswers(defaultEasyGuideAnswers, fixedDate);

    expect(result.config.name).toBeTruthy();
    expect(result.defaultName).toBe(buildDefaultEasyGuideName(defaultEasyGuideAnswers));
    expect(result.config.prayerLanguageById).toEqual({});
  });

  it("easy builder only sets selected non-English prayers when requested", () => {
    const result = createUserRosaryConfigFromWizardAnswers(
      {
        ...defaultEasyGuideAnswers,
        languageChoice: "choose",
        prayerLanguageById: {
          "our-father": "la",
          "hail-mary": "es",
          "fatima-prayer": "en",
        },
      },
      fixedDate,
    );

    expect(result.config.prayerLanguageById).toEqual({
      "our-father": "la",
      "hail-mary": "es",
    });
  });

  it("preserves repeated-prayer display preference in normalized saved guide config", () => {
    const config = createTestGuide({
      preferences: {
        ...createTestGuide().preferences,
        showRepeatedPrayersIndividually: true,
      },
    });

    expect(config.preferences.showRepeatedPrayersIndividually).toBe(true);
  });

  it("adds common saint invocations without duplicating or removing custom names", () => {
    const saints = appendCommonSaintInvocations([
      "Saint Joseph",
      "St. Teresa of Calcutta",
      " saint john paul ii ",
    ]);

    expect(commonSaintInvocations).toContain("Saint Michael the Archangel");
    expect(saints).toContain("St. Teresa of Calcutta");
    expect(saints.filter((saint) => saint === "Saint Joseph")).toHaveLength(1);
    expect(saints.some((saint) => saint === "Saint John Paul II")).toBe(false);
    expect(saints).toEqual([
      "Saint Joseph",
      "St. Teresa of Calcutta",
      "saint john paul ii",
      "Our Lady of the Rosary",
      "Saint Michael the Archangel",
      "All holy angels and saints",
    ]);
  });

  it("keeps the saint directory structured with stable unique searchable entries", () => {
    const ids = saintDirectory.map((saint) => saint.id);

    expect(new Set(ids).size).toBe(ids.length);
    expect(saintDirectory.every((saint) => saint.id && saint.name && saint.tags.length > 0)).toBe(true);
    expect(saintDirectory.some((saint) => saint.name === "Saint Thomas Aquinas")).toBe(true);
  });

  it("searches the saint directory by name, tag, case, and empty query", () => {
    expect(searchSaintDirectory("Joseph").map((saint) => saint.name)).toContain("Saint Joseph");
    expect(searchSaintDirectory("wisdom").map((saint) => saint.name)).toContain("Saint Thomas Aquinas");
    expect(searchSaintDirectory("CHASTITY").map((saint) => saint.name)).toContain("Saint Maria Goretti");
    expect(searchSaintDirectory("students").map((saint) => saint.name)).toContain("Saint Thomas Aquinas");
    expect(searchSaintDirectory("zzzz-no-saint")).toEqual([]);
    expect(searchSaintDirectory("")).toHaveLength(saintDirectory.length);
  });

  it("resolves selected saint IDs and manual custom invocations without duplicates", () => {
    const invocations = normalizeSaintInvocations({
      enabled: true,
      selectedSaintIds: ["saint-joseph"],
      customSaintInvocations: ["Blessed Pier Giorgio Frassati", "Saint Joseph"],
      saints: [],
    });

    expect(invocations.selectedSaintIds).toEqual(["saint-joseph"]);
    expect(invocations.customSaintInvocations).toEqual(["Blessed Pier Giorgio Frassati"]);
    expect(getSaintInvocationNames(invocations)).toEqual([
      "Saint Joseph",
      "Blessed Pier Giorgio Frassati",
    ]);
  });

  it("updates selected saints while preserving manual entries and avoiding common duplicates", () => {
    const startingInvocations = normalizeSaintInvocations({
      enabled: true,
      selectedSaintIds: ["saint-joseph"],
      customSaintInvocations: ["Blessed Pier Giorgio Frassati"],
      saints: [],
    });
    const selected = setSelectedSaintInvocationIds(startingInvocations, ["saint-thomas-aquinas"]);
    const withManualDuplicate = addManualSaintInvocation(selected, "Saint Thomas Aquinas");
    const withCommon = addCommonSaintInvocations(withManualDuplicate, commonSaintInvocations);
    const withoutThomas = removeSaintInvocation(withCommon, "Saint Thomas Aquinas");

    expect(getSaintInvocationNames(selected)).toEqual([
      "Saint Thomas Aquinas",
      "Blessed Pier Giorgio Frassati",
    ]);
    expect(getSaintInvocationNames(withManualDuplicate).filter((saint) => saint === "Saint Thomas Aquinas")).toHaveLength(1);
    expect(getSaintInvocationNames(withCommon).filter((saint) => saint === "Saint Joseph")).toHaveLength(1);
    expect(getSaintInvocationNames(withoutThomas)).not.toContain("Saint Thomas Aquinas");
    expect(getSaintInvocationNames(withoutThomas)).toContain("Blessed Pier Giorgio Frassati");
  });

  it("removes selected directory saints even when there are no manual custom entries", () => {
    const invocations = normalizeSaintInvocations({
      enabled: true,
      selectedSaintIds: ["saint-joseph", "saint-thomas-aquinas"],
      customSaintInvocations: [],
      saints: ["Saint Joseph", "Saint Thomas Aquinas"],
    });
    const withoutJoseph = removeSaintInvocation(invocations, "Saint Joseph");

    expect(withoutJoseph.selectedSaintIds).toEqual(["saint-thomas-aquinas"]);
    expect(withoutJoseph.customSaintInvocations).toEqual([]);
    expect(getSaintInvocationNames(withoutJoseph)).toEqual(["Saint Thomas Aquinas"]);
  });

  it("preserves selected and manual saint invocations in normalized saved guides and backups", () => {
    const guide = createTestGuide({
      saintInvocations: {
        enabled: true,
        selectedSaintIds: ["saint-joseph", "saint-thomas-aquinas"],
        customSaintInvocations: ["Blessed Pier Giorgio Frassati"],
        saints: [],
      },
    });
    const normalized = normalizeStoredRosaryConfigs(createStoredCollection([guide])).items[0];
    const backup = createGuideBackupFile({
      type: "single-guide",
      guides: [normalized],
      exportedAt: fixedDate,
    });
    const parsed = validateGuideBackupFile(backup);

    expect(normalized.saintInvocations.selectedSaintIds).toEqual([
      "saint-joseph",
      "saint-thomas-aquinas",
    ]);
    expect(normalized.saintInvocations.customSaintInvocations).toEqual([
      "Blessed Pier Giorgio Frassati",
    ]);
    expect(parsed.ok).toBe(true);
    if (!parsed.ok) {
      throw new Error("Expected guide backup to validate.");
    }
    expect(parsed.result.guides[0].saintInvocations.selectedSaintIds).toEqual([
      "saint-joseph",
      "saint-thomas-aquinas",
    ]);
  });

  it("renders selected saint invocations in flow, step-by-step mode, and guide cards", () => {
    const config = createTestGuide({
      saintInvocations: {
        enabled: true,
        selectedSaintIds: ["saint-joseph", "saint-thomas-aquinas"],
        customSaintInvocations: ["Blessed Pier Giorgio Frassati"],
        saints: [],
      },
    });
    const flow = buildRosaryFlow(config);
    const steps = createPrayerSteps(config, { repeatedPrayerMode: "group" });
    const cards = generateGuideCardsFromConfig(config, { cardSize: "full-1", cardCount: 1 }, fixedDate);
    const cardText = generatedText(cards.cards[0]);

    expect(flow.some((step) => step.text?.includes("Saint Thomas Aquinas, pray for us."))).toBe(true);
    expect(steps.some((step) => step.type === "saint-invocation" && step.body?.includes("Saint Thomas Aquinas"))).toBe(true);
    expect(cardText).toContain("Saint Thomas Aquinas, pray for us.");
    expect(cardText).toContain("Blessed Pier Giorgio Frassati, pray for us.");
  });

  it("detects which common leader notes are missing from custom guide guidance", () => {
    const existing: CustomGuidance[] = [
      {
        id: "existing-note",
        title: commonLeaderNoteTemplates[0].title,
        text: commonLeaderNoteTemplates[0].text,
        stepType: "leader-note",
        insertionPoint: commonLeaderNoteTemplates[0].insertionPoint,
      },
      {
        id: "regular-guidance",
        title: commonLeaderNoteTemplates[1].title,
        text: "A regular note with the same title should not count as a leader note.",
        stepType: "instruction",
        insertionPoint: "before-decades",
      },
    ];

    expect(getMissingCommonLeaderNoteTemplates(existing).map((note) => note.key)).toEqual([
      "outdoor-pacing",
      "closing-thanks",
    ]);
  });

  it("renders custom builder leader notes and makes the full guide flow available", () => {
    const config = createTestGuide({
      customGuidance: [
        {
          id: "custom-leader-note",
          title: "Quiet start cue",
          text: "Invite everyone to silence their phones before beginning.",
          stepType: "leader-note",
          insertionPoint: "before-opening",
        },
      ],
    });
    const flow = buildRosaryFlow(config);

    expect(flow.length).toBeGreaterThan(24);
    expect(flow.some((step) => step.type === "leader-note" && step.title === "Quiet start cue")).toBe(true);
  });

  it("lists template and quick-builder leader notes in the builder leader-note resolver", () => {
    const templateGuide = createDefaultUserConfigFromTemplate("rosary-walk-leader");
    const quickBuilderGuide = createUserRosaryConfigFromWizardAnswers(
      {
        ...defaultEasyGuideAnswers,
        purpose: "walk-group",
      },
      fixedDate,
    ).config;

    expect(getActiveLeaderNotesForBuilder(templateGuide).map((note) => note.title)).toEqual([
      "Gather and orient the group",
      "Outdoor pacing reminder",
      "Thank the group",
    ]);
    expect(getActiveLeaderNotesForBuilder(quickBuilderGuide)).toHaveLength(3);
    expect(formatLeaderNoteStatus(1, true)).toBe("1 leader note enabled");
    expect(formatLeaderNoteStatus(3, false)).toBe("3 leader notes hidden");
  });

  it("edits a template-created leader note and persists it through normalized saved guide data", () => {
    const guide = createDefaultUserConfigFromTemplate("rosary-walk-leader");
    const edited = updateLeaderNoteInConfig(guide, "leader-gather", {
      title: "Edited gathering note",
      text: "Invite everyone to gather near the church steps.",
      insertionPoint: "before-decades",
    });
    const normalized = normalizeStoredRosaryConfigs(createStoredCollection([edited])).items[0];
    const notes = getActiveLeaderNotesForBuilder(normalized);
    const flow = buildRosaryFlow(normalized);

    expect(normalized.steps.some((step) => step.id === "leader-gather")).toBe(false);
    expect(notes.some((note) => note.id === "leader-gather" && note.insertionPoint === "before-decades")).toBe(true);
    expect(flow.some((step) => step.id === "leader-gather" && step.title === "Edited gathering note")).toBe(true);
    expect(flow.some((step) => step.text === "Invite everyone to gather near the church steps.")).toBe(true);
  });

  it("deletes template and manual leader notes without resurrecting them after save/load", () => {
    const guide = createDefaultUserConfigFromTemplate("rosary-walk-leader");
    const withManual = {
      ...guide,
      customGuidance: [
        ...guide.customGuidance,
        {
          id: "manual-leader-note",
          title: "Manual leader note",
          text: "A manual note.",
          stepType: "leader-note" as const,
          insertionPoint: "after-opening" as const,
        },
      ],
    };
    const withoutTemplate = deleteLeaderNoteFromConfig(withManual, "leader-gather");
    const withoutBoth = deleteLeaderNoteFromConfig(withoutTemplate, "manual-leader-note");
    const normalized = normalizeStoredRosaryConfigs(createStoredCollection([withoutBoth])).items[0];
    const flow = buildRosaryFlow(normalized);

    expect(getActiveLeaderNotesForBuilder(normalized).map((note) => note.id)).not.toContain("leader-gather");
    expect(getActiveLeaderNotesForBuilder(normalized).map((note) => note.id)).not.toContain("manual-leader-note");
    expect(flow.some((step) => step.id === "leader-gather")).toBe(false);
    expect(flow.some((step) => step.id === "manual-leader-note")).toBe(false);
  });

  it("avoids duplicate common notes and treats preview-deleted leader notes as inactive until reset", () => {
    const guide = createDefaultUserConfigFromTemplate("rosary-walk-leader");
    const afterCommon = addMissingCommonLeaderNotesToConfig(guide, (prefix) => `${prefix}-test`);
    const previewDeleted = {
      ...afterCommon,
      guideFlowEdits: deleteGuideFlowItem(undefined, "leader-gather"),
    };

    expect(getMissingCommonLeaderNoteTemplatesForConfig(guide)).toHaveLength(0);
    expect(getActiveLeaderNotesForBuilder(afterCommon)).toHaveLength(3);
    expect(getLeaderNotesForBuilder(previewDeleted)).toHaveLength(3);
    expect(getActiveLeaderNotesForBuilder(previewDeleted).map((note) => note.id)).not.toContain("leader-gather");
    expect(buildRosaryFlow(previewDeleted).some((step) => step.id === "leader-gather")).toBe(false);
    expect(getActiveLeaderNotesForBuilder({ ...previewDeleted, guideFlowEdits: undefined })).toHaveLength(3);
  });

  it("hides disabled leader notes in generated guide-card output without deleting them", () => {
    const guide = createDefaultUserConfigFromTemplate("rosary-walk-leader");
    const hidden = {
      ...guide,
      preferences: {
        ...guide.preferences,
        showLeaderNotes: false,
      },
    };
    const hiddenCards = generateGuideCardsFromConfig(hidden, { cardSize: "full-1", cardCount: 1 }, fixedDate);
    const visibleCards = generateGuideCardsFromConfig(guide, { cardSize: "full-1", cardCount: 1 }, fixedDate);

    expect(getActiveLeaderNotesForBuilder(hidden)).toHaveLength(3);
    expect(generatedText(hiddenCards.cards[0])).not.toContain("Gather and orient the group");
    expect(generatedText(visibleCards.cards[0])).toContain("Gather and orient the group");
    expect(createPrayerSteps(hidden, { includeLeaderNotes: false }).some((step) => step.type === "leader-note")).toBe(false);
  });
});

describe("guide-level flow edits", () => {
  it("generates unique stable flow item IDs for the same guide config", () => {
    const config = createTestGuide();
    const first = buildRosaryFlow(config).map((step) => step.id);
    const second = buildRosaryFlow(config).map((step) => step.id);

    expect(first).toEqual(second);
    expect(new Set(first).size).toBe(first.length);
    expect(first.some((id) => id.includes("hail-marys"))).toBe(true);
  });

  it("applies title, text, full-short, delete, and order edits without changing canonical prayers", () => {
    const base = createTestGuide({
      prayerLanguageById: {
        "hail-mary": "es",
      },
      customGuidance: [
        {
          id: "leader-note-preview",
          title: "Original leader cue",
          text: "Original leader text.",
          stepType: "leader-note",
          insertionPoint: "before-opening",
        },
      ],
    });
    const baseFlow = buildRosaryFlow(base);
    const leaderNote = baseFlow.find((step) => step.id === "leader-note-preview");
    const hailMary = baseFlow.find((step) => step.prayer?.id === "hail-mary");
    const saintInvocation = baseFlow.find((step) => step.id === "saint-invocations");

    if (!leaderNote || !hailMary || !saintInvocation) {
      throw new Error("Expected test guide to include a leader note, Hail Mary, and saint invocation.");
    }

    const currentIds = baseFlow.map((step) => step.id);
    const withMoved = moveGuideFlowItem(undefined, currentIds, hailMary.id, "up");
    const withTitle = setGuideFlowItemTitle(withMoved, leaderNote.id, "Edited leader cue");
    const withText = setGuideFlowItemText(withTitle, leaderNote.id, "Edited leader text.");
    const withShortPrayer = setGuideFlowItemFullText(withText, hailMary.id, false);
    const withDeletion = deleteGuideFlowItem(withShortPrayer, saintInvocation.id);
    const edited = createTestGuide({
      ...base,
      guideFlowEdits: withDeletion,
    });
    const editedFlow = buildRosaryFlow(edited);
    const editedLeaderNote = editedFlow.find((step) => step.id === leaderNote.id);
    const editedHailMary = editedFlow.find((step) => step.id === hailMary.id);

    expect(editedFlow.findIndex((step) => step.id === hailMary.id)).toBe(
      baseFlow.findIndex((step) => step.id === hailMary.id) - 1,
    );
    expect(editedFlow.some((step) => step.id === saintInvocation.id)).toBe(false);
    expect(editedLeaderNote?.title).toBe("Edited leader cue");
    expect(editedLeaderNote?.text).toBe("Edited leader text.");
    expect(editedHailMary?.text).toBe(getCompactPrayerText(prayersById["hail-mary"], "es"));
    expect(prayersById["hail-mary"].text).toContain("Hail Mary, full of grace");
  });

  it("removes leader notes, saint invocations, and custom guidance from resolved output", () => {
    const config = createTestGuide({
      customGuidance: [
        {
          id: "custom-guidance-preview",
          title: "Custom Guidance",
          text: "Pray quietly here.",
          stepType: "instruction",
          insertionPoint: "before-closing",
        },
        {
          id: "leader-note-preview",
          title: "Leader Cue",
          text: "Invite the group to pause.",
          stepType: "leader-note",
          insertionPoint: "before-opening",
        },
      ],
    });
    const edits = ["custom-guidance-preview", "leader-note-preview", "saint-invocations"].reduce(
      (current, id) => deleteGuideFlowItem(current, id),
      undefined as UserRosaryConfig["guideFlowEdits"],
    );
    const flow = buildRosaryFlow({ ...config, guideFlowEdits: edits });

    expect(flow.some((step) => step.id === "custom-guidance-preview")).toBe(false);
    expect(flow.some((step) => step.id === "leader-note-preview")).toBe(false);
    expect(flow.some((step) => step.id === "saint-invocations")).toBe(false);
  });

  it("persists flow edits through saved guide normalization and guide backups", () => {
    const config = createTestGuide({
      guideFlowEdits: setGuideFlowItemText(undefined, "saint-invocations", "Saint Joseph, pray for us.\nSaint Anne, pray for us."),
    });
    const normalized = normalizeStoredRosaryConfigs(createStoredCollection([config])).items[0];
    const backup = createGuideBackupFile({
      type: "single-guide",
      guides: [normalized],
      exportedAt: fixedDate,
    });
    const parsed = validateGuideBackupFile(backup);

    expect(normalized.guideFlowEdits?.itemTextOverrides["saint-invocations"]).toContain("Saint Anne");
    expect(parsed.ok).toBe(true);
    if (!parsed.ok) {
      throw new Error("Expected guide backup to validate.");
    }
    expect(parsed.result.guides[0].guideFlowEdits?.itemTextOverrides["saint-invocations"]).toContain("Saint Anne");
  });

  it("uses edited guide flow in step-by-step mode and generated guide cards", () => {
    const config = createTestGuide({
      guideFlowEdits: setGuideFlowItemText(undefined, "saint-invocations", "Saint Joseph, pray for us.\nSaint Anne, pray for us."),
    });
    const steps = createPrayerSteps(config, { repeatedPrayerMode: "group" });
    const cards = generateGuideCardsFromConfig(config, { cardSize: "full-1", cardCount: 1 }, fixedDate);

    expect(steps.some((step) => step.type === "saint-invocation" && step.body?.includes("Saint Anne"))).toBe(true);
    expect(generatedText(cards.cards[0])).toContain("Saint Anne, pray for us.");
  });

  it("resetting flow edits restores generated flow without erasing guide settings", () => {
    const config = createTestGuide({
      name: "Edited Flow Guide",
      prayerLanguageById: {
        "our-father": "la",
      },
      guideFlowEdits: deleteGuideFlowItem(undefined, "saint-invocations"),
    });
    const editedFlow = buildRosaryFlow(config);
    const reset = normalizeStoredRosaryConfigs(createStoredCollection([{ ...config, guideFlowEdits: undefined }])).items[0];
    const resetFlow = buildRosaryFlow(reset);

    expect(editedFlow.some((step) => step.id === "saint-invocations")).toBe(false);
    expect(resetFlow.some((step) => step.id === "saint-invocations")).toBe(true);
    expect(reset.name).toBe("Edited Flow Guide");
    expect(reset.prayerLanguageById?.["our-father"]).toBe("la");
  });

  it("reorders guide flow items for drag/drop without duplication, loss, or invalid-id crashes", () => {
    const visibleIds = ["opening", "our-father", "hail-mary", "closing"];
    const movedDown = reorderGuideFlowItem(undefined, visibleIds, "our-father", "closing", "after");
    const movedUp = reorderGuideFlowItem(movedDown, movedDown?.itemOrder ?? [], "closing", "opening", "before");
    const sameTarget = reorderGuideFlowItem(movedUp, movedUp?.itemOrder ?? [], "closing", "closing", "after");
    const invalidDragged = reorderGuideFlowItem(movedUp, movedUp?.itemOrder ?? [], "missing", "opening", "before");
    const invalidTarget = reorderGuideFlowItem(movedUp, movedUp?.itemOrder ?? [], "opening", "missing", "before");

    expect(movedDown?.itemOrder).toEqual(["opening", "hail-mary", "closing", "our-father"]);
    expect(movedUp?.itemOrder).toEqual(["closing", "opening", "hail-mary", "our-father"]);
    expect(sameTarget).toBe(movedUp);
    expect(invalidDragged).toBe(movedUp);
    expect(invalidTarget).toBe(movedUp);
    expect(new Set(movedUp?.itemOrder).size).toBe(visibleIds.length);
    expect([...(movedUp?.itemOrder ?? [])].sort()).toEqual([...visibleIds].sort());
  });

  it("stores drag/drop reorder in the same itemOrder model used by move up/down and reset", () => {
    const config = createTestGuide();
    const baseFlow = buildRosaryFlow(config);
    const ourFather = baseFlow.find((step) => step.prayer?.id === "our-father");
    const hailMary = baseFlow.find((step) => step.prayer?.id === "hail-mary");
    const firstId = baseFlow[0].id;

    if (!ourFather || !hailMary) {
      throw new Error("Expected test guide to include Our Father and Hail Mary.");
    }

    const dragged = reorderGuideFlowItem(
      undefined,
      baseFlow.map((step) => step.id),
      hailMary.id,
      firstId,
      "before",
    );
    const moved = moveGuideFlowItem(
      dragged,
      buildRosaryFlow({ ...config, guideFlowEdits: dragged }).map((step) => step.id),
      hailMary.id,
      "down",
    );
    const normalized = normalizeStoredRosaryConfigs(
      createStoredCollection([{ ...config, guideFlowEdits: moved }]),
    ).items[0];
    const reset = normalizeStoredRosaryConfigs(
      createStoredCollection([{ ...normalized, guideFlowEdits: undefined }]),
    ).items[0];
    const staleOrder = reorderGuideFlowItem(
      {
        itemOrder: ["stale-id", ...baseFlow.map((step) => step.id)],
        deletedItemIds: [],
        itemTextOverrides: {},
        itemTitleOverrides: {},
        itemFullTextOverrides: {},
      },
      ["stale-id", ...baseFlow.map((step) => step.id)],
      "stale-id",
      ourFather.id,
      "after",
    );
    const staleFlow = buildRosaryFlow({ ...config, guideFlowEdits: staleOrder });

    expect(dragged?.itemOrder[0]).toBe(hailMary.id);
    expect(moved?.itemOrder).toEqual(
      moveGuideFlowItem(dragged, dragged?.itemOrder ?? [], hailMary.id, "down")?.itemOrder,
    );
    expect(normalized.guideFlowEdits?.itemOrder).toEqual(moved?.itemOrder);
    expect(buildRosaryFlow(normalized).map((step) => step.id)).toEqual(moved?.itemOrder);
    expect(reset.guideFlowEdits).toBeUndefined();
    expect(staleFlow.some((step) => step.id === "stale-id")).toBe(false);
    expect(new Set(staleFlow.map((step) => step.id)).size).toBe(staleFlow.length);
  });

  it("preserves preview edits, deletes, full-short overrides, leader notes, saints, and downstream output after drag/drop", () => {
    const config = createTestGuide({
      customGuidance: [
        {
          id: "custom-guidance-drag",
          title: "Custom Drag Cue",
          text: "Custom cue text.",
          stepType: "instruction",
          insertionPoint: "before-closing",
        },
      ],
      prayerLanguageById: {
        "hail-mary": "es",
      },
    });
    const baseFlow = buildRosaryFlow(config);
    const leaderNote = baseFlow.find((step) => step.type === "leader-note");
    const hailMary = baseFlow.find((step) => step.prayer?.id === "hail-mary");
    const saintInvocation = baseFlow.find((step) => step.id === "saint-invocations");
    const customGuidance = baseFlow.find((step) => step.id === "custom-guidance-drag");
    const closingPrayer = baseFlow.find((step) => step.id === "selected-closing-st-michael-prayer");

    if (!leaderNote || !hailMary || !saintInvocation || !customGuidance || !closingPrayer) {
      throw new Error("Expected test guide to include leader note, Hail Mary, saint invocation, custom guidance, and St. Michael prayer.");
    }

    const reordered = reorderGuideFlowItem(
      undefined,
      baseFlow.map((step) => step.id),
      saintInvocation.id,
      leaderNote.id,
      "before",
    );
    const withLeaderTitle = setGuideFlowItemTitle(reordered, leaderNote.id, "Edited walk leader note");
    const withLeaderText = setGuideFlowItemText(withLeaderTitle, leaderNote.id, "Edited walk leader text.");
    const withSaintText = setGuideFlowItemText(
      withLeaderText,
      saintInvocation.id,
      "Saint Joseph, pray for us.\nSaint Anne, pray for us.",
    );
    const withShortPrayer = setGuideFlowItemFullText(withSaintText, hailMary.id, false);
    const withDeletion = deleteGuideFlowItem(withShortPrayer, closingPrayer.id);
    const edited = { ...config, guideFlowEdits: withDeletion };
    const flow = buildRosaryFlow(edited);
    const prayerSteps = createPrayerSteps(edited, { repeatedPrayerMode: "group" });
    const cards = generateGuideCardsFromConfig(edited, { cardSize: "full-1", cardCount: 1 }, fixedDate);
    const backup = createGuideBackupFile({
      type: "single-guide",
      guides: [normalizeStoredRosaryConfigs(createStoredCollection([edited])).items[0]],
      exportedAt: fixedDate,
    });
    const parsed = validateGuideBackupFile(backup);

    expect(flow.findIndex((step) => step.id === saintInvocation.id)).toBeLessThan(
      flow.findIndex((step) => step.id === leaderNote.id),
    );
    expect(flow.find((step) => step.id === leaderNote.id)?.title).toBe("Edited walk leader note");
    expect(flow.find((step) => step.id === leaderNote.id)?.text).toBe("Edited walk leader text.");
    expect(flow.find((step) => step.id === hailMary.id)?.text).toBe(
      getCompactPrayerText(prayersById["hail-mary"], "es"),
    );
    expect(flow.some((step) => step.id === closingPrayer.id)).toBe(false);
    expect(flow.some((step) => step.id === customGuidance.id)).toBe(true);
    expect(getActiveLeaderNotesForBuilder(edited).some((note) => note.id === leaderNote.id)).toBe(true);
    expect(getSaintInvocationNames(edited.saintInvocations)).toContain("Saint Joseph");
    expect(prayerSteps.findIndex((step) => step.sourceFlowItemId === saintInvocation.id)).toBeLessThan(
      prayerSteps.findIndex((step) => step.sourceFlowItemId === leaderNote.id),
    );
    expect(generatedText(cards.cards[0])).toContain("Saint Anne, pray for us.");
    expect(generatedText(cards.cards[0])).not.toContain("St. Michael the Archangel");
    expect(parsed.ok).toBe(true);
    if (!parsed.ok) {
      throw new Error("Expected guide backup to validate.");
    }
    const imported = prepareGuideBackupImport({
      backup: {
        guides: parsed.result.guides,
        cardCustomizations: parsed.result.cardCustomizations,
      },
      existingGuides: [],
      createId: (prefix) => `${prefix}-imported`,
      now: fixedDate,
    });

    expect(parsed.result.guides[0].guideFlowEdits?.itemOrder).toEqual(withDeletion?.itemOrder);
    expect(imported.guides[0].guideFlowEdits?.itemOrder).toEqual(withDeletion?.itemOrder);
  });
});

describe("step-by-step prayer mode", () => {
  it("creates stable unique steps with mysteries, closings, and saint invocations", () => {
    const steps = createPrayerSteps(createTestGuide(), { repeatedPrayerMode: "group" });
    const ids = steps.map((step) => step.id);

    expect(steps.length).toBeGreaterThan(0);
    expect(new Set(ids).size).toBe(ids.length);
    expect(steps.some((step) => step.prayerId === "apostles-creed")).toBe(true);
    expect(steps.some((step) => step.type === "mystery" && step.mysteryName === "The Agony in the Garden")).toBe(true);
    expect(steps.find((step) => step.type === "mystery" && step.mysteryName === "The Agony in the Garden")?.mysteryTitle).toBe(
      "First Sorrowful Mystery",
    );
    expect(steps.some((step) => step.prayerId === "hail-holy-queen")).toBe(true);
    expect(steps.some((step) => step.prayerId === "st-michael-prayer")).toBe(true);
    expect(steps.some((step) => step.type === "saint-invocation" && step.body?.includes("Saint Joseph"))).toBe(true);
  });

  it("does not carry mystery context into closing prayers", () => {
    const steps = createPrayerSteps(createTestGuide(), { repeatedPrayerMode: "group" });
    const closingPrayer = steps.find((step) => step.prayerId === "hail-holy-queen");
    const saintInvocations = steps.find((step) => step.type === "saint-invocation");

    expect(closingPrayer?.mysteryName).toBeUndefined();
    expect(closingPrayer?.decadeIndex).toBeUndefined();
    expect(saintInvocations?.mysteryName).toBeUndefined();
  });

  it("expands repeated prayers when counting each prayer", () => {
    const steps = createPrayerSteps(createTestGuide(), { repeatedPrayerMode: "count" });
    const decadeHailMarys = steps.filter(
      (step) => step.prayerId === "hail-mary" && step.repeatTotal === 10,
    );
    const openingHailMarys = steps.filter(
      (step) => step.prayerId === "hail-mary" && step.repeatTotal === 3,
    );

    expect(decadeHailMarys).toHaveLength(50);
    expect(decadeHailMarys.slice(0, 10).map((step) => step.repeatIndex)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    expect(decadeHailMarys[3].title).toContain("4 of 10");
    expect(openingHailMarys).toHaveLength(3);
  });

  it("groups repeated prayers when using a physical rosary", () => {
    const steps = createPrayerSteps(createTestGuide(), { repeatedPrayerMode: "group" });
    const decadeHailMaryGroups = steps.filter(
      (step) => step.type === "repeated-prayer" && step.prayerId === "hail-mary" && step.repeatCount === 10,
    );
    const openingHailMaryGroups = steps.filter(
      (step) => step.type === "repeated-prayer" && step.prayerId === "hail-mary" && step.repeatCount === 3,
    );

    expect(decadeHailMaryGroups).toHaveLength(5);
    expect(decadeHailMaryGroups[0].title).toBe("Hail Mary x 10");
    expect(openingHailMaryGroups).toHaveLength(1);
  });

  it("maps counted Hail Mary progress to the matching grouped decade", () => {
    const countSteps = createPrayerSteps(createTestGuide(), { repeatedPrayerMode: "count" });
    const groupSteps = createPrayerSteps(createTestGuide(), { repeatedPrayerMode: "group" });
    const currentIndex = countSteps.findIndex(
      (step) => step.prayerId === "hail-mary" && step.decadeIndex === 1 && step.repeatIndex === 4,
    );
    const nextIndex = findBestMatchingPrayerStepIndex({
      currentStep: countSteps[currentIndex],
      nextSteps: groupSteps,
      currentIndex,
      currentTotal: countSteps.length,
    });

    expect(groupSteps[nextIndex].title).toBe("Hail Mary x 10");
    expect(groupSteps[nextIndex].decadeIndex).toBe(1);
    expect(groupSteps[nextIndex].repeatGroupId).toBe(countSteps[currentIndex].repeatGroupId);
  });

  it("maps grouped Hail Mary progress to the first counted step in the same decade", () => {
    const groupSteps = createPrayerSteps(createTestGuide(), { repeatedPrayerMode: "group" });
    const countSteps = createPrayerSteps(createTestGuide(), { repeatedPrayerMode: "count" });
    const currentIndex = groupSteps.findIndex(
      (step) => step.prayerId === "hail-mary" && step.decadeIndex === 2 && step.repeatCount === 10,
    );
    const nextIndex = findBestMatchingPrayerStepIndex({
      currentStep: groupSteps[currentIndex],
      nextSteps: countSteps,
      currentIndex,
      currentTotal: groupSteps.length,
    });

    expect(countSteps[nextIndex].title).toBe("Hail Mary 1 of 10");
    expect(countSteps[nextIndex].decadeIndex).toBe(2);
    expect(countSteps[nextIndex].repeatGroupId).toBe(groupSteps[currentIndex].repeatGroupId);
  });

  it("preserves non-repeated prayer position across repeated-prayer modes", () => {
    const countSteps = createPrayerSteps(createTestGuide(), { repeatedPrayerMode: "count" });
    const groupSteps = createPrayerSteps(createTestGuide(), { repeatedPrayerMode: "group" });
    const ourFatherIndex = countSteps.findIndex(
      (step) => step.prayerId === "our-father" && step.decadeIndex === 3,
    );
    const gloryBeIndex = countSteps.findIndex(
      (step) => step.prayerId === "glory-be" && step.decadeIndex === 3,
    );
    const nextOurFatherIndex = findBestMatchingPrayerStepIndex({
      currentStep: countSteps[ourFatherIndex],
      nextSteps: groupSteps,
      currentIndex: ourFatherIndex,
      currentTotal: countSteps.length,
    });
    const nextGloryBeIndex = findBestMatchingPrayerStepIndex({
      currentStep: countSteps[gloryBeIndex],
      nextSteps: groupSteps,
      currentIndex: gloryBeIndex,
      currentTotal: countSteps.length,
    });

    expect(groupSteps[nextOurFatherIndex].prayerId).toBe("our-father");
    expect(groupSteps[nextOurFatherIndex].decadeIndex).toBe(3);
    expect(groupSteps[nextGloryBeIndex].prayerId).toBe("glory-be");
    expect(groupSteps[nextGloryBeIndex].decadeIndex).toBe(3);
  });

  it("falls back to approximate progress when no logical match exists", () => {
    const nextSteps: PrayerStep[] = Array.from({ length: 4 }, (_, index) => ({
      id: `fallback-${index}`,
      sourceFlowItemId: `fallback-${index}`,
      logicalStepKey: `fallback-${index}`,
      type: "text",
      title: `Fallback ${index}`,
    }));
    const currentStep: PrayerStep = {
      id: "missing",
      sourceFlowItemId: "missing",
      logicalStepKey: "missing",
      type: "text",
      title: "Missing",
    };

    expect(
      findBestMatchingPrayerStepIndex({
        currentStep,
        nextSteps,
        currentIndex: 5,
        currentTotal: 10,
      }),
    ).toBe(2);
  });

  it("respects mixed English, Latin, and Spanish guide settings", () => {
    const steps = createPrayerSteps(
      createTestGuide({
        prayerLanguageById: {
          "our-father": "la",
          "hail-mary": "es",
          "fatima-prayer": "en",
        },
      }),
      { repeatedPrayerMode: "group" },
    );

    expect(steps.some((step) => step.prayerId === "our-father" && step.body?.includes("Pater noster"))).toBe(true);
    expect(steps.some((step) => step.prayerId === "hail-mary" && step.body?.includes("Dios te salve, María"))).toBe(true);
    expect(steps.some((step) => step.prayerId === "fatima-prayer" && step.body?.includes("O my Jesus"))).toBe(true);
  });

  it("uses Spanish repeated Hail Mary text in grouped and counted modes", () => {
    const config = createTestGuide({
      prayerLanguageById: {
        "hail-mary": "es",
      },
    });
    const groupedSteps = createPrayerSteps(config, { repeatedPrayerMode: "group" });
    const countedSteps = createPrayerSteps(config, { repeatedPrayerMode: "count" });

    expect(groupedSteps.some((step) => step.prayerId === "hail-mary" && step.body?.includes("Dios te salve, María"))).toBe(true);
    expect(countedSteps.some((step) => step.prayerId === "hail-mary" && step.body?.includes("Dios te salve, María"))).toBe(true);
  });

  it("handles navigation boundaries", () => {
    expect(getNextPrayerStepIndex(0, 3)).toBe(1);
    expect(getNextPrayerStepIndex(2, 3)).toBe(3);
    expect(getNextPrayerStepIndex(3, 3)).toBe(3);
    expect(getPreviousPrayerStepIndex(2, 3)).toBe(1);
    expect(getPreviousPrayerStepIndex(0, 3)).toBe(0);
    expect(clampPrayerStepIndex(99, 3)).toBe(3);
    expect(clampPrayerStepIndex(-4, 3)).toBe(0);
  });
});

describe("card content generation", () => {
  it("includes selected sections, prayers, saints, and language variants", () => {
    const config = createTestGuide({
      prayerLanguageById: {
        "our-father": "es",
        "glory-be": "la",
      },
    });
    const generated = generateGuideCardsFromConfig(config, { cardSize: "full-1", cardCount: 1 }, fixedDate);
    const text = generatedText(generated.cards[0]);

    expect(text).toContain("Opening");
    expect(text).toContain("Hail, holy Queen");
    expect(text).toContain("St. Michael the Archangel");
    expect(text).toContain("Saint Joseph, pray for us.");
    expect(text).not.toContain("Memorare");
    expect(text).toContain("Padre nuestro");
    expect(text).toContain("Gloria Patri");
  });

  it("lets card-specific language overrides beat guide-level language", () => {
    const config = createTestGuide({
      prayerLanguageById: {
        "our-father": "en",
        "hail-mary": "es",
      },
    });
    const customization = createCustomization(config.id, {
      prayerLanguageOverrides: {
        "our-father": "la",
        "hail-mary": "en",
      },
    });
    const generated = generateGuideCardsFromConfig(config, { cardSize: "full-1", cardCount: 1 }, fixedDate, customization);

    expect(generatedText(generated.cards[0])).toContain("Pater noster");
    expect(generatedText(generated.cards[0])).toContain("Hail Mary...");
    expect(generatedText(generated.cards[0])).not.toContain("Dios te salve, María...");
  });

  it("applies text overrides, deleted items, and full-prayer overrides without changing source identity", () => {
    const config = createTestGuide();
    const baseline = generateGuideCardsFromConfig(config, { cardSize: "full-1", cardCount: 1 }, fixedDate);
    const itemIds = getVisibleEditableItemIds(allSides(baseline.cards[0]));
    const firstPrayerId = itemIds.find((id) => id.includes("opening")) ?? itemIds[0];
    const secondItemId = itemIds.find((id) => id !== firstPrayerId) ?? itemIds[1];
    const customization = createCustomization(config.id, {
      itemOrder: itemIds,
      removedItemIds: [secondItemId],
      fullPrayerOverrides: {
        "our-father": true,
      },
      textOverrides: {
        [firstPrayerId]: "Custom opening line.",
      },
    });
    const generated = generateGuideCardsFromConfig(config, { cardSize: "full-1", cardCount: 1 }, fixedDate, customization);
    const text = generatedText(generated.cards[0]);
    const visibleIds = getVisibleEditableItemIds(allSides(generated.cards[0]));

    expect(text).toContain("Custom opening line.");
    expect(visibleIds).not.toContain(secondItemId);
    expect(text).toContain("Our Father, who art in heaven");
    expect(text).not.toContain("Our Father:");
    expect(text).not.toContain("Grip");
    expect(text).not.toContain("Remove");
  });

  it("renders compact and full prayer text without card-only label prefixes", () => {
    const config = createTestGuide({
      prayerLanguageById: {
        "hail-mary": "es",
        "fatima-prayer": "es",
      },
    });
    const generated = generateGuideCardsFromConfig(
      config,
      { cardSize: "full-1", cardCount: 1, fullPrayerIds: ["fatima-prayer", "sign-of-the-cross"] },
      fixedDate,
    );
    const text = generatedText(generated.cards[0]);

    expect(text).toContain("10x - Dios te salve, María...");
    expect(text).toContain("Glory be...");
    expect(text).toContain("Oh Jesús mío, perdona nuestros pecados");
    expect(text).toContain("In the name of the Father, and of the Son, and of the Holy Spirit. Amen.");
    expect(text).not.toContain("Oración de Fátima:");
    expect(text).not.toContain("Sign of the Cross:");
    expect(text).not.toContain("10 Ave Maria prayers");
  });

  it("renders Holy Father's Intentions as a compact group after the closing prayer", () => {
    const generated = generateGuideCardsFromConfig(createTestGuide(), { cardSize: "full-1", cardCount: 1 }, fixedDate);
    const sourceBlocks = generated.cards[0].sourceBlocks ?? allSides(generated.cards[0]).flatMap((side) => side.blocks);
    const compactGroupIndex = sourceBlocks.findIndex((block) =>
      block.sourceItemIds?.includes("holy-father-intentions:group"),
    );
    const closingPrayerIndex = sourceBlocks.findIndex((block) =>
      block.lines?.some((line) => line.includes("O God, whose Only Begotten Son")),
    );
    const additionalClosingIndex = sourceBlocks.findIndex((block) =>
      block.lines?.some((line) => line.includes("St. Michael the Archangel")),
    );
    const compactGroup = sourceBlocks[compactGroupIndex];

    expect(compactGroup?.type).toBe("compact-group");
    expect(compactGroup?.heading).toBe("Holy Father's Intentions");
    expect(compactGroup?.lines?.every((line) => line.startsWith("- "))).toBe(true);
    expect(compactGroup?.sourceItemIds).toEqual(["holy-father-intentions:group"]);
    expect(compactGroupIndex).toBeGreaterThan(closingPrayerIndex);
    expect(compactGroupIndex).toBeLessThan(additionalClosingIndex);
  });

  it("removes the Final heading while preserving the closing Sign of the Cross item", () => {
    const generated = generateGuideCardsFromConfig(
      createTestGuide({
        prayerLanguageById: {
          "sign-of-the-cross": "la",
        },
      }),
      { cardSize: "full-1", cardCount: 1, fullPrayerIds: ["sign-of-the-cross"] },
      fixedDate,
    );
    const sourceBlocks = generated.cards[0].sourceBlocks ?? allSides(generated.cards[0]).flatMap((side) => side.blocks);
    const finalSign = sourceBlocks.find((block) => block.id === "layout:final-sign:line-1");
    const text = generatedText(generated.cards[0]);

    expect(sourceBlocks.some((block) => block.heading === "Final")).toBe(false);
    expect(text).not.toContain("Final");
    expect(finalSign?.heading).toBeUndefined();
    expect(finalSign?.lines?.[0]).toBe("In nomine Patris, et Filii, et Spiritus Sancti. Amen.");
  });

  it("uses Spanish Sign of the Cross title for short cards and prayer text for full cards", () => {
    const config = createTestGuide({
      prayerLanguageById: {
        "sign-of-the-cross": "es",
      },
    });
    const compact = generateGuideCardsFromConfig(config, { cardSize: "full-1", cardCount: 1 }, fixedDate);
    const full = generateGuideCardsFromConfig(
      config,
      { cardSize: "full-1", cardCount: 1, fullPrayerIds: ["sign-of-the-cross"] },
      fixedDate,
    );

    expect(generatedText(compact.cards[0])).toContain("Señal de la Cruz");
    expect(generatedText(full.cards[0])).toContain("En el nombre del Padre, y del Hijo, y del Espíritu Santo. Amén.");
    expect(generatedText(full.cards[0])).not.toContain("Señal de la Cruz:");
  });

  it("keeps mystery fruit text with its mystery as one editable unit", () => {
    const generated = generateGuideCardsFromConfig(
      createTestGuide(),
      { cardSize: "pocket-4", cardCount: 1 },
      fixedDate,
    );
    const mysteryItem = allSides(generated.cards[0])
      .flatMap((side) => side.blocks)
      .flatMap((block) => block.lines ?? [])
      .find((line) => line.includes("The First Sorrowful Mystery"));

    expect(mysteryItem).toBe(
      "1. The First Sorrowful Mystery is The Agony in the Garden. The fruit of this mystery is Sorrow for sin. Scripture: Luke 22:41-44.",
    );
    expect(generatedText(generated.cards[0])).not.toMatch(/\nSorrow for sin\./);
  });

  it("renders added card-only items and reset removes them", () => {
    const config = createTestGuide();
    const customItems = [
      createGuideCardCustomItem({
        id: "custom-section",
        kind: "section",
        sectionId: "custom-section",
        text: "Walk Notes",
      }),
      createGuideCardCustomItem({
        id: "custom-note",
        kind: "note",
        sectionId: "custom-section",
        text: "Meet by the front steps.",
      }),
      createGuideCardCustomItem({
        id: "custom-leader-note",
        kind: "leader-note",
        sectionId: "custom-section",
        text: "Wait until the group has crossed safely.",
      }),
      createGuideCardCustomItem({
        id: "custom-intention",
        kind: "intention",
        sectionId: "custom-section",
        text: "For our parish families.",
      }),
      createGuideCardCustomItem({
        id: "custom-saint",
        kind: "saint-invocation",
        sectionId: "custom-section",
        text: "Saint Anne",
      }),
      createGuideCardCustomItem({
        id: "custom-prayer",
        kind: "prayer",
        sectionId: "custom-section",
        text: "Hail Mary",
        prayerId: "hail-mary",
        prayerLanguage: "es",
        printMode: "short",
      }),
      createGuideCardCustomItem({
        id: "custom-text",
        kind: "custom-text",
        sectionId: "custom-section",
        text: "Bring extra printed cards.",
      }),
    ];
    const customized = generateGuideCardsFromConfig(
      config,
      { cardSize: "full-1", cardCount: 1 },
      fixedDate,
      createCustomization(config.id, { customItems }),
    );
    const reset = generateGuideCardsFromConfig(
      config,
      { cardSize: "full-1", cardCount: 1 },
      fixedDate,
      createCustomization(config.id),
    );
    const text = generatedText(customized.cards[0]);

    expect(text).toContain("Walk Notes");
    expect(text).toContain("Meet by the front steps.");
    expect(text).toContain("Wait until the group has crossed safely.");
    expect(text).toContain("For our parish families.");
    expect(text).toContain("Saint Anne, pray for us.");
    expect(text).toContain("Dios te salve, María...");
    expect(text).toContain("Bring extra printed cards.");
    expect(generatedText(reset.cards[0])).not.toContain("Walk Notes");
  });

  it("empty customization behaves as a reset of card-only customizations", () => {
    const config = createTestGuide();
    const baseline = generateGuideCardsFromConfig(config, { cardSize: "full-1", cardCount: 1 }, fixedDate);
    const customized = generateGuideCardsFromConfig(
      config,
      { cardSize: "full-1", cardCount: 1 },
      fixedDate,
      createCustomization(config.id, {
        removedItemIds: [getVisibleEditableItemIds(allSides(baseline.cards[0]))[0]],
      }),
    );
    const reset = generateGuideCardsFromConfig(
      config,
      { cardSize: "full-1", cardCount: 1 },
      fixedDate,
      createCustomization(config.id),
    );

    expect(generatedText(customized.cards[0])).not.toBe(generatedText(baseline.cards[0]));
    expect(generatedText(reset.cards[0])).toBe(generatedText(baseline.cards[0]));
  });
});

describe("card ordering and reordering", () => {
  it("moves items up and down", () => {
    const ids = ["a", "b", "c"];

    expect(moveEditableItem(ids, "b", "up")).toEqual(["b", "a", "c"]);
    expect(moveEditableItem(ids, "b", "down")).toEqual(["a", "c", "b"]);
    expect(moveEditableItem(ids, "a", "up")).toBe(ids);
  });

  it("reorders drag/drop within and across sections without duplication or loss", () => {
    const ids = ["opening:line-1", "opening:line-2", "closing:line-1", "closing:line-2"];
    const sameSection = reorderEditableItem(ids, "opening:line-1", "opening:line-2", "after");
    const crossSection = reorderEditableItem(ids, "opening:line-1", "closing:line-1", "before");

    expect(sameSection).toEqual(["opening:line-2", "opening:line-1", "closing:line-1", "closing:line-2"]);
    expect(crossSection).toEqual(["opening:line-2", "opening:line-1", "closing:line-1", "closing:line-2"]);
    expect(new Set(crossSection).size).toBe(ids.length);
    expect(crossSection.sort()).toEqual([...ids].sort());
    expect(findDuplicateIds(crossSection)).toEqual([]);
  });

  it("inserts added items after a visible target", () => {
    expect(insertEditableItemAfter(["a", "b", "c"], "new", "b")).toEqual(["a", "b", "new", "c"]);
    expect(insertEditableItemAfter(["a", "b", "c"], "new")).toEqual(["a", "b", "c", "new"]);
  });

  it("inserts added items above or below a selected visible target", () => {
    const ids = ["opening:heading", "opening:line-1", "opening:line-2"];

    expect(insertEditableItemRelative(ids, "new", "opening:line-1", "before")).toEqual([
      "opening:heading",
      "new",
      "opening:line-1",
      "opening:line-2",
    ]);
    expect(insertEditableItemRelative(ids, "new", "opening:line-1", "after")).toEqual([
      "opening:heading",
      "opening:line-1",
      "new",
      "opening:line-2",
    ]);
  });

  it("treats section headings as editable standalone items", () => {
    const config = createTestGuide();
    const baseline = generateGuideCardsFromConfig(config, { cardSize: "full-1", cardCount: 1 }, fixedDate);
    const itemIds = getVisibleEditableItemIds(allSides(baseline.cards[0]));
    const customized = generateGuideCardsFromConfig(
      config,
      { cardSize: "full-1", cardCount: 1 },
      fixedDate,
      createCustomization(config.id, {
        textOverrides: {
          "opening:heading": "Custom Opening",
        },
        removedItemIds: ["intentions:heading"],
      }),
    );
    const customizedIds = getVisibleEditableItemIds(allSides(customized.cards[0]));

    expect(itemIds).toContain("opening:heading");
    expect(itemIds).toContain("opening:line-1");
    expect(generatedText(customized.cards[0])).toContain("Custom Opening");
    expect(customizedIds).not.toContain("intentions:heading");
    expect(customizedIds).toContain("intentions:line-1");
    expect(findDuplicateIds(customizedIds)).toEqual([]);
  });

  it("preserves stable editable item IDs and unique rendered keys", () => {
    const generated = generateGuideCardsFromConfig(createTestGuide(), { cardSize: "full-1", cardCount: 1 }, fixedDate);
    const sides = allSides(generated.cards[0]);
    const itemIds = getVisibleEditableItemIds(sides);
    const renderedKeys = sides.flatMap((side) => side.blocks.map((block) => block.layoutInstanceId ?? block.id));

    expect(itemIds.length).toBeGreaterThan(0);
    expect(findDuplicateIds(itemIds)).toEqual([]);
    expect(findDuplicateIds(renderedKeys)).toEqual([]);
  });
});

describe("card layout packing", () => {
  it("packs measured blocks front-first using the fewest faces", () => {
    const blocks = [
      createMeasuredTestBlock("a"),
      createMeasuredTestBlock("b"),
      createMeasuredTestBlock("c"),
    ];
    const heights = new Map(blocks.map((block) => [getGuideCardBlockKey(block), 5]));
    const packed = packGuideCardBlocksByHeight(blocks, heights, 10);

    expect(packed.sides.map((side) => side.map((block) => block.id))).toEqual([["a", "b"], ["c"]]);
    expect(packed.warnings).toEqual([]);
  });

  it("moves a heading with its first child instead of orphaning it", () => {
    const blocks = [
      createMeasuredTestBlock("intro"),
      createMeasuredTestBlock("section-heading", "heading", "Measured Section"),
      createMeasuredTestBlock("section-line"),
    ];
    const heights = new Map([
      ["intro", 8],
      ["section-heading", 4],
      ["section-line", 8],
    ]);
    const packed = packGuideCardBlocksByHeight(blocks, heights, 12);

    expect(packed.sides.map((side) => side.map((block) => block.id))).toEqual([
      ["intro"],
      ["section-heading", "section-line"],
    ]);
  });

  it.each(GUIDE_CARD_LAYOUTS)("%s keeps tiny content front-only when it fits", (layout) => {
    const config = createTestGuide();
    const baseline = generateGuideCardsFromConfig(config, { cardSize: layout.id, cardCount: 1 }, fixedDate);
    const itemIds = getVisibleEditableItemIds(allSides(baseline.cards[0]));
    const keepIds = new Set(itemIds.slice(0, 2));
    const compact = generateGuideCardsFromConfig(
      config,
      { cardSize: layout.id, cardCount: 1 },
      fixedDate,
      createCustomization(config.id, {
        itemOrder: itemIds,
        removedItemIds: itemIds.filter((id) => !keepIds.has(id)),
      }),
    );

    expect(compact.cards[0].front.blocks.length).toBeGreaterThan(0);
    expect(compact.cards[0].back).toBeUndefined();
    expect(compact.cards[0].extraSides).toEqual([]);
    expect(compact.warnings.some((warning) => warning.includes("Layout integrity warning"))).toBe(false);
  });

  it.each(GUIDE_CARD_LAYOUTS)("%s preserves dense content without premature empty faces", (layout) => {
    const config = createTestGuide();
    const generated = generateGuideCardsFromConfig(
      config,
      {
        cardSize: layout.id,
        cardCount: layout.cardsPerPage,
        fullPrayerIds: getRelevantGuidePrayerOptions(config).map((prayer) => prayer.id),
      },
      fixedDate,
    );
    const sides = allSides(generated.cards[0]);

    expect(generated.warnings.some((warning) => warning.includes("not placed"))).toBe(false);
    expect(generated.warnings.some((warning) => warning.includes("even though face"))).toBe(false);
    expect(hasEmptyFaceBeforeNonEmpty(sides)).toBe(false);
    expect(findDuplicateIds(sides.flatMap((side) => side.blocks.map((block) => block.layoutInstanceId ?? block.id)))).toEqual([]);
    expect(sides.every((side) => side.blocks.every((block) => block.type === "heading" || !block.heading || (block.lines?.length ?? 0) > 0 || Boolean(block.body)))).toBe(true);

    if ((generated.cards[0].extraSides?.length ?? 0) > 0) {
      expect(generated.cards[0].front.blocks.length).toBeGreaterThan(0);
      expect(generated.cards[0].back?.blocks.length).toBeGreaterThan(0);
    }
  });
});

describe("mobile guide card actions", () => {
  it("shows full/short toggle for prayer items only", () => {
    const prayerActions = getMobileGuideCardActionItems(
      {
        itemType: "prayer",
        prayerId: "hail-mary",
        printMode: "short",
      },
      { canMoveUp: true, canMoveDown: true },
    );
    const headingActions = getMobileGuideCardActionItems(
      {
        itemType: "heading",
      },
      { canMoveUp: false, canMoveDown: true },
    );

    expect(prayerActions.map((action) => action.id)).toContain("toggle-full");
    expect(prayerActions.find((action) => action.id === "toggle-full")?.label).toBe("Show full prayer");
    expect(headingActions.map((action) => action.id)).not.toContain("toggle-full");
    expect(headingActions.find((action) => action.id === "move-up")?.enabled).toBe(false);
    expect(headingActions.find((action) => action.id === "move-down")?.enabled).toBe(true);
  });

  it("hides edit, remove, and full toggle when item capabilities do not support them", () => {
    const actions = getMobileGuideCardActionItems(
      {
        itemType: "prayer",
        prayerId: "our-father",
        printMode: "full",
        canToggleFullPrayer: false,
        canEdit: false,
        canDelete: false,
      },
      { canMoveUp: true, canMoveDown: false },
    );
    const actionIds = actions.map((action) => action.id);

    expect(actionIds).not.toContain("edit");
    expect(actionIds).not.toContain("toggle-full");
    expect(actionIds).not.toContain("remove");
    expect(actionIds).toEqual(["add-above", "add-below", "move-up", "move-down"]);
    expect(actions.find((action) => action.id === "move-down")?.enabled).toBe(false);
  });
});

describe("preview and print data parity", () => {
  it("uses the same generated content model for preview and print inputs", () => {
    const config = createTestGuide({
      prayerLanguageById: {
        "fatima-prayer": "es",
      },
    });
    const options = normalizeGuideCardLayoutOptions({
      cardSize: "pocket-4",
      cardCount: 4,
      fullPrayerIds: ["apostles-creed"],
    });
    const customization = createCustomization(config.id, {
      prayerLanguageOverrides: {
        "hail-mary": "la",
        "our-father": "es",
      },
      textOverrides: {
        "card:title": "Parity Test",
      },
    });
    const preview = generateGuideCardsFromConfig(config, options, fixedDate, customization);
    const print = generateGuideCardsFromConfig(config, options, fixedDate, customization);

    expect(print.cards[0]).toEqual(preview.cards[0]);
    expect(generatedText(print.cards[0])).toContain("Parity Test");
    expect(generatedText(print.cards[0])).toContain("Oh Jesús mío");
    expect(generatedText(print.cards[0])).toContain("Ave Maria");
    expect(generatedText(print.cards[0])).toContain("Padre nuestro");
    expect(generatedText(print.cards[0])).not.toMatch(/Edit|Remove|Grip|Drag item/);
  });
});

describe("storage validation", () => {
  it("handles empty, invalid, old, and malformed saved guide data safely", () => {
    const validGuide = createTestGuide();

    expect(normalizeStoredRosaryConfigs(undefined)).toEqual({ items: [], recovered: false });
    expect(normalizeStoredRosaryConfigs("not-json-after-parse")).toEqual({ items: [], recovered: true });
    expect(normalizeStoredRosaryConfigs([{ nope: true }])).toEqual({ items: [], recovered: true });
    expect(normalizeStoredRosaryConfigs([validGuide]).items).toHaveLength(1);
    expect(normalizeStoredRosaryConfigs(createStoredCollection([validGuide])).items[0].id).toBe(validGuide.id);
  });

  it("handles malformed customization and layout option data safely", () => {
    const config = createTestGuide();
    const customization = createCustomization(config.id, {
      itemOrder: ["a", "a", "b"],
      removedItemIds: ["x", "x"],
      fullPrayerOverrides: {
        "our-father": true,
        "not-a-prayer": true,
      } as Record<string, boolean>,
      prayerLanguageOverrides: {
        "our-father": "es",
        "not-a-prayer": "la",
      } as Record<string, "la" | "es">,
      customItems: [
        createGuideCardCustomItem({
          id: "good-custom-item",
          kind: "note",
          sectionId: "custom",
          text: "Keep me.",
        }),
        {
          id: "bad-custom-item",
          kind: "bad",
          sectionId: "custom",
          text: "Drop me.",
        },
      ] as unknown as GuideCardCustomization["customItems"],
      textOverrides: {
        keep: "yes",
        drop: 12 as unknown as string,
      },
    });
    const normalized = normalizeStoredGuideCardCustomizations([customization]);

    expect(normalized.items[0].itemOrder).toEqual(["a", "b"]);
    expect(normalized.items[0].removedItemIds).toEqual(["x"]);
    expect(normalized.items[0].fullPrayerOverrides).toEqual({ "our-father": true });
    expect(normalized.items[0].prayerLanguageOverrides).toEqual({ "our-father": "es" });
    expect(normalized.items[0].customItems?.map((item) => item.id)).toEqual(["good-custom-item"]);
    expect(normalized.items[0].textOverrides).toEqual({ keep: "yes" });
    expect(normalizeStoredGuideCardLayoutOptions({ cardSize: "bad", cardCount: 999 }).cardSize).toBe("pocket-4");
  });
});

describe("guide backup import and export", () => {
  it("exports a selected guide with backup metadata and related card customization", () => {
    const guide = createTestGuide({
      prayerLanguageById: {
        "our-father": "es",
        "hail-mary": "la",
      },
    });
    const customization = createCustomization(guide.id, {
      prayerLanguageOverrides: {
        "fatima-prayer": "es",
      },
      textOverrides: {
        "opening:line-1": "Custom backup line.",
      },
    });
    const backup = createGuideBackupFile({
      type: "single-guide",
      guides: [guide],
      cardCustomizations: [customization, createCustomization("other-guide")],
      exportedAt: fixedDate,
    });

    expect(backup.app).toBe("walk-the-rosary");
    expect(backup.version).toBe(1);
    expect(backup.exportedAt).toBe(fixedDate.toISOString());
    expect(backup.type).toBe("single-guide");
    expect(backup.guides).toHaveLength(1);
    expect(backup.guides[0].id).toBe(guide.id);
    expect(backup.guides[0].prayerLanguageById).toEqual({
      "our-father": "es",
      "hail-mary": "la",
    });
    expect(backup.cardCustomizations).toEqual([customization]);
    expect(backup.cardCustomizations[0].prayerLanguageOverrides).toEqual({
      "fatima-prayer": "es",
    });
    expect(createGuideBackupFilename(guide.name, "single-guide")).toBe(
      "walk-the-rosary-regression-test-guide.json",
    );
  });

  it("exports all guides with matching card customizations", () => {
    const firstGuide = createTestGuide({ id: "first-guide", name: "First Guide" });
    const secondGuide = createTestGuide({ id: "second-guide", name: "Second Guide" });
    const firstCustomization = createCustomization(firstGuide.id);
    const secondCustomization = createCustomization(secondGuide.id);
    const backup = createGuideBackupFile({
      type: "all-guides",
      guides: [firstGuide, secondGuide],
      cardCustomizations: [firstCustomization, secondCustomization, createCustomization("orphan")],
      exportedAt: fixedDate,
    });

    expect(backup.type).toBe("all-guides");
    expect(backup.guides.map((guide) => guide.id)).toEqual(["first-guide", "second-guide"]);
    expect(backup.cardCustomizations.map((customization) => customization.guideId)).toEqual([
      "first-guide",
      "second-guide",
    ]);
    expect(createGuideBackupFilename("", "all-guides")).toBe("walk-the-rosary-guides-backup.json");
  });

  it("imports a single guide and remaps duplicate guide IDs safely", () => {
    const existingGuide = createTestGuide({ id: "test-guide", name: "Regression Test Guide" });
    const backupGuide = createTestGuide({
      id: "test-guide",
      name: "Regression Test Guide",
      prayerLanguageById: {
        "hail-mary": "es",
      },
    });
    const backup = createGuideBackupFile({
      type: "single-guide",
      guides: [backupGuide],
      cardCustomizations: [createCustomization(backupGuide.id)],
      exportedAt: fixedDate,
    });
    const parsed = validateGuideBackupFile(backup);

    expect(parsed.ok).toBe(true);

    const result = prepareGuideBackupImport({
      backup,
      existingGuides: [existingGuide],
      existingCustomizations: [createCustomization(existingGuide.id)],
      createId: () => "imported-guide-id",
      now: fixedDate,
    });

    expect(result.importedGuideCount).toBe(1);
    expect(result.guides).toHaveLength(2);
    expect(result.guides[0].id).toBe(existingGuide.id);
    expect(result.guides[1].id).toBe("imported-guide-id");
    expect(result.guides[1].name).toBe("Regression Test Guide Copy");
    expect(result.guides[1].prayerLanguageById).toEqual(backupGuide.prayerLanguageById);
    expect(result.cardCustomizations.map((customization) => customization.guideId)).toEqual([
      "test-guide",
      "imported-guide-id",
    ]);
    expect(result.remappedGuideIds).toEqual({ "test-guide": "imported-guide-id" });
  });

  it("imports multiple guides and remaps related customizations", () => {
    const firstGuide = createTestGuide({ id: "first-guide", name: "First Guide" });
    const secondGuide = createTestGuide({ id: "second-guide", name: "Second Guide" });
    const backup = createGuideBackupFile({
      type: "all-guides",
      guides: [firstGuide, secondGuide],
      cardCustomizations: [createCustomization(firstGuide.id), createCustomization(secondGuide.id)],
      exportedAt: fixedDate,
    });
    const result = prepareGuideBackupImport({
      backup,
      existingGuides: [createTestGuide({ id: "first-guide", name: "First Guide" })],
      existingCustomizations: [],
      createId: () => "first-guide-copy",
      now: fixedDate,
    });

    expect(result.importedGuideCount).toBe(2);
    expect(result.guides.map((guide) => guide.id)).toEqual([
      "first-guide",
      "first-guide-copy",
      "second-guide",
    ]);
    expect(result.cardCustomizations.map((customization) => customization.guideId)).toEqual([
      "first-guide-copy",
      "second-guide",
    ]);
  });

  it("rejects invalid backup JSON without producing import data", () => {
    expect(parseGuideBackupJson("{bad json").ok).toBe(false);
    expect(parseGuideBackupJson(JSON.stringify({ app: "other", guides: [] })).ok).toBe(false);
    expect(parseGuideBackupJson(JSON.stringify({ app: "walk-the-rosary", version: 1, type: "single-guide", exportedAt: fixedDate.toISOString(), guides: [] })).ok).toBe(false);
  });
});

function createTestGuide(overrides: Partial<UserRosaryConfig> = {}): UserRosaryConfig {
  return {
    ...createDefaultUserConfigFromTemplate("rosary-walk-leader"),
    id: "test-guide",
    name: "Regression Test Guide",
    mysterySetMode: "manual",
    selectedMysterySetId: "sorrowful",
    selectedClosingPrayerIds: ["hail-holy-queen", "closing-prayer", "st-michael-prayer"],
    saintInvocations: {
      enabled: true,
      saints: ["Saint Joseph"],
      selectedSaintIds: ["saint-joseph"],
      customSaintInvocations: [],
    },
    ...overrides,
  };
}

function createCustomization(
  guideId: string,
  overrides: Partial<GuideCardCustomization> = {},
): GuideCardCustomization {
  return {
    guideId,
    itemOrder: [],
    removedItemIds: [],
    fullPrayerOverrides: {},
    prayerLanguageOverrides: {},
    customItems: [],
    textOverrides: {},
    updatedAt: "2026-06-26T00:00:00.000Z",
    ...overrides,
  };
}

function allSides(card: GeneratedGuideCard): GuideCardSide[] {
  return [card.front, ...(card.back ? [card.back] : []), ...(card.extraSides ?? [])];
}

function generatedText(card: GeneratedGuideCard): string {
  return allSides(card)
    .flatMap((side) => [
      side.title,
      side.subtitle ?? "",
      ...side.blocks.flatMap((block) => [block.heading ?? "", block.body ?? "", ...(block.lines ?? [])]),
    ])
    .join("\n");
}

function createMeasuredTestBlock(
  id: string,
  type: GuideCardBlock["type"] = "instruction",
  heading?: string,
): GuideCardBlock {
  return {
    id,
    layoutInstanceId: id,
    type,
    heading,
    lines: type === "heading" ? undefined : [`${id} text`],
    estimatedWeight: 1,
    sourceItemIds: [id],
    editableItems: [
      {
        id,
        type: type === "heading" ? "heading" : "text",
        sectionId: id,
        currentText: heading ?? `${id} text`,
        order: 0,
      },
    ],
  };
}

function hasEmptyFaceBeforeNonEmpty(sides: GuideCardSide[]): boolean {
  return sides.some(
    (side, index) => side.blocks.length > 0 && sides.slice(0, index).some((previous) => previous.blocks.length === 0),
  );
}
