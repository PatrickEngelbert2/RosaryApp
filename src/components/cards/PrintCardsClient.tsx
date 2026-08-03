"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Rsv2ceCopyrightNotice } from "@/components/common/Rsv2ceCopyrightNotice";
import { useMeasuredGuideCardLayout } from "@/components/cards/GuideCardMeasurementHost";
import { PrintCardPage } from "@/components/cards/PrintCardPage";
import { normalizeGuideCardLayoutOptions } from "@/lib/rosary/cardUtils";
import {
  chunkCardsForPrint,
  createDefaultGeneratedGuideConfig,
  generateGuideCardsFromConfig,
} from "@/lib/rosary/generateGuideCards";
import { getGuideCardLayout } from "@/lib/rosary/guideCardLayouts";
import {
  getActiveRosaryConfig,
  getGuideCardCustomization,
  getGuideCardLayoutOptions,
  getGuideCardSelectedGuideId,
  getSavedRosaryConfigs,
} from "@/lib/rosary/storage";
import type { GuideCardCustomization, GuideCardLayoutOptions, UserRosaryConfig } from "@/lib/rosary/types";

const DEFAULT_GUIDE_ID = "default-guide";

export function PrintCardsClient() {
  const [guide, setGuide] = useState<UserRosaryConfig>(() => createDefaultGeneratedGuideConfig());
  const [layoutOptions, setLayoutOptions] = useState<GuideCardLayoutOptions>(() =>
    normalizeGuideCardLayoutOptions({}),
  );
  const [customization, setCustomization] = useState<GuideCardCustomization>(() =>
    getGuideCardCustomization(DEFAULT_GUIDE_ID),
  );
  const [usedFallback, setUsedFallback] = useState(true);

  useEffect(() => {
    queueMicrotask(() => {
      const params = new URLSearchParams(window.location.search);
      const savedGuides = getSavedRosaryConfigs();
      const storedOptions = getGuideCardLayoutOptions();
      const guideId = params.get("guide") ?? getGuideCardSelectedGuideId();
      const wantsDefaultGuide = guideId === DEFAULT_GUIDE_ID;

      setLayoutOptions(storedOptions);

      if (wantsDefaultGuide) {
        const defaultGuide = createDefaultGeneratedGuideConfig();
        setGuide(defaultGuide);
        setCustomization(getGuideCardCustomization(defaultGuide.id));
        setUsedFallback(savedGuides.length === 0);
        return;
      }

      const selectedGuide =
        guideId ? savedGuides.find((item) => item.id === guideId) : undefined;
      const activeGuide = getActiveRosaryConfig();
      const nextGuide = selectedGuide ?? activeGuide ?? savedGuides[0];

      if (nextGuide) {
        setGuide(nextGuide);
        setCustomization(getGuideCardCustomization(nextGuide.id));
        setUsedFallback(false);
        return;
      }

      const defaultGuide = createDefaultGeneratedGuideConfig();
      setGuide(defaultGuide);
      setCustomization(getGuideCardCustomization(defaultGuide.id));
      setUsedFallback(true);
    });
  }, []);

  const generatedCardSet = useMemo(
    () => generateGuideCardsFromConfig(guide, layoutOptions, undefined, customization),
    [customization, guide, layoutOptions],
  );
  const measuredLayout = useMeasuredGuideCardLayout(generatedCardSet);
  const printCardSet = measuredLayout.cardSet;
  const printGroups = useMemo(
    () => (printCardSet ? chunkCardsForPrint(printCardSet.cards, printCardSet.cardsPerPage) : []),
    [printCardSet],
  );
  const hasBackSide = Boolean(printCardSet?.cards[0]?.back);
  const extraSideCount = printCardSet?.cards[0]?.extraSides?.length ?? 0;
  const cardSizeLabel = getGuideCardLayout(generatedCardSet.layoutOptions.cardSize).shortLabel;
  const printSideSummary =
    measuredLayout.isMeasuring
      ? "a measured layout that is still being prepared."
      : extraSideCount > 0
      ? `front/back grid slots plus ${extraSideCount} extra ${
          extraSideCount === 1 ? "side" : "sides"
        } for dense cards.`
      : hasBackSide
        ? "matching front/back grid slots."
        : "front-only cards for these settings.";

  return (
    <>
      <div className="no-print mx-auto w-full max-w-4xl px-5 py-8 sm:px-6 lg:px-8">
        <div className="rounded-lg border border-blue-900/10 bg-white p-5 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-wide text-gold-500">
            Print Cards
          </p>
          <h1 className="mt-2 text-3xl font-bold text-blue-900">
            {generatedCardSet.sourceRosaryConfigName}
          </h1>
          <p className="mt-3 leading-7 text-slate-700">
            This print view renders {generatedCardSet.cardCount} generated {cardSizeLabel}{" "}
            {generatedCardSet.cardCount === 1 ? "card" : "cards"} from the selected guide. Use
            your browser print dialog to print or save as PDF. For double-sided printing, try flip
            on long edge first; if backs are upside down, try flip on short edge.
          </p>
          <p className="mt-3 rounded-md bg-cream-100 px-4 py-3 text-sm font-medium text-slate-700">
            {generatedCardSet.mysterySetTitle} - {generatedCardSet.cardsPerPage} per page with
            {" "}
            {printSideSummary}
          </p>
          {measuredLayout.isMeasuring ? (
            <p className="mt-3 rounded-md bg-cream-100 px-4 py-3 text-sm font-medium text-slate-700">
              Preparing print layout...
            </p>
          ) : null}
          {usedFallback ? (
            <p className="mt-3 rounded-md bg-cream-100 px-4 py-3 text-sm font-medium text-slate-700">
              No saved guide was found, so this page is showing a default generated guide.
            </p>
          ) : null}
          {printCardSet?.includesScriptureReadings ? (
            <div className="mt-3">
              <Rsv2ceCopyrightNotice />
            </div>
          ) : null}
          {printCardSet && printCardSet.warnings.length > 0 ? (
            <div className="mt-3 space-y-2 rounded-md bg-cream-100 px-4 py-3 text-sm font-medium text-slate-700">
              {printCardSet.warnings.map((warning) => (
                <p key={warning}>{warning}</p>
              ))}
            </div>
          ) : null}
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              disabled={measuredLayout.isMeasuring}
              onClick={() => window.print()}
              className="interactive-button interactive-button-primary rounded-md bg-blue-900 px-5 py-3 font-semibold text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-900/30 focus-visible:ring-offset-2 focus-visible:ring-offset-cream-50 disabled:cursor-not-allowed disabled:opacity-60"
            >
              Print / Save as PDF
            </button>
            <Link
              href="/cards"
              className="interactive-button interactive-button-secondary inline-flex items-center justify-center rounded-md border border-blue-900/20 bg-white px-5 py-3 font-semibold text-blue-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-900/30 focus-visible:ring-offset-2 focus-visible:ring-offset-cream-50"
            >
              Back to Guide Cards
            </Link>
          </div>
        </div>
      </div>

      {printCardSet ? (
        <div className="print-document">
          {printCardSet.includesScriptureReadings ? (
            <Rsv2ceCopyrightNotice compact className="print-scripture-notice" />
          ) : null}
          {printGroups.map((cards, index) => (
            <div key={`print-group-${index}`}>
              <PrintCardPage
                cards={cards}
                side="front"
                pageLabel={`Sheet ${index + 1} fronts`}
                cardsPerPage={printCardSet.cardsPerPage}
                cardSize={printCardSet.layoutOptions.cardSize}
              />
              {hasBackSide ? (
                <PrintCardPage
                  cards={cards}
                  side="back"
                  pageLabel={`Sheet ${index + 1} backs`}
                  cardsPerPage={printCardSet.cardsPerPage}
                  cardSize={printCardSet.layoutOptions.cardSize}
                />
              ) : null}
              {Array.from({ length: extraSideCount }, (_, extraIndex) => (
                <PrintCardPage
                  key={`extra-${extraIndex}`}
                  cards={cards}
                  side="back"
                  extraSideIndex={extraIndex}
                  pageLabel={`Sheet ${index + 1} extra side ${extraIndex + 1}`}
                  cardsPerPage={printCardSet.cardsPerPage}
                  cardSize={printCardSet.layoutOptions.cardSize}
                />
              ))}
            </div>
          ))}
        </div>
      ) : null}
      {measuredLayout.measurementHost}
    </>
  );
}
