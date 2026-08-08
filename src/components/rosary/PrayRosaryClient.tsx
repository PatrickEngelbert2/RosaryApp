"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { Rsv2ceCopyrightNotice } from "@/components/common/Rsv2ceCopyrightNotice";
import { CollapsiblePrayer } from "@/components/rosary/CollapsiblePrayer";
import { MysteryPrayerCard } from "@/components/rosary/MysteryPrayerCard";
import { StepByStepPrayerMode } from "@/components/rosary/StepByStepPrayerMode";
import { Card } from "@/components/ui/Card";
import {
  buildRosaryFlow,
  expandRepeatedPrayerStep,
  getMysterySetForConfig,
} from "@/lib/rosary/buildRosaryFlow";
import {
  createDefaultUserConfigFromTemplate,
  normalizeRosaryConfig,
} from "@/lib/rosary/configUtils";
import {
  deleteRosaryConfig,
  getActiveRosaryConfig,
  getSavedRosaryConfigs,
  setActiveRosaryConfig,
} from "@/lib/rosary/storage";
import {
  createBuiltInMysterySetRosaryConfigs,
  isBuiltInMysterySetRosaryConfig,
  resolveInitialPrayConfig,
} from "@/lib/rosary/todaysRosary";
import type { RenderedRosaryStep, UserRosaryConfig } from "@/lib/rosary/types";

type PrayerViewMode = "scroll" | "step";

export function PrayRosaryClient() {
  const searchParams = useSearchParams();
  const builtInConfigs = useMemo(() => createBuiltInMysterySetRosaryConfigs(), []);
  const todaysRosaryConfig = builtInConfigs[0];
  const [configs, setConfigs] = useState<UserRosaryConfig[]>([]);
  const [selectedConfigId, setSelectedConfigId] = useState(todaysRosaryConfig.id);
  const [viewMode, setViewMode] = useState<PrayerViewMode>("scroll");
  const [largeText, setLargeText] = useState(true);
  const [showLeaderNotes, setShowLeaderNotes] = useState(true);
  const [showRepeatedPrayers, setShowRepeatedPrayers] = useState(false);
  const [expandAll, setExpandAll] = useState(false);
  const [collapseAll, setCollapseAll] = useState(false);

  useEffect(() => {
    queueMicrotask(() => {
      const savedConfigs = getSavedRosaryConfigs();
      const params = new URLSearchParams(searchParams.toString());
      setConfigs(savedConfigs);
      const startingConfig = resolveInitialPrayConfig({
        params,
        builtInConfigs,
        savedConfigs,
        activeConfig: getActiveRosaryConfig(),
      });

      setSelectedConfigId(startingConfig.id);
      setLargeText(startingConfig.preferences.defaultLargeText);
      setShowLeaderNotes(startingConfig.preferences.showLeaderNotes);
      setShowRepeatedPrayers(startingConfig.preferences.showRepeatedPrayersIndividually);

      setViewMode(params.get("mode") === "step" ? "step" : "scroll");
    });
  }, [builtInConfigs, searchParams]);

  const selectedConfig = useMemo(() => {
    return (
      builtInConfigs.find((config) => config.id === selectedConfigId) ??
      configs.find((config) => config.id === selectedConfigId) ??
      todaysRosaryConfig ??
      normalizeRosaryConfig(createDefaultUserConfigFromTemplate("standard-rosary"))
    );
  }, [builtInConfigs, configs, selectedConfigId, todaysRosaryConfig]);

  const flow = useMemo(() => buildRosaryFlow(selectedConfig), [selectedConfig]);
  const mysterySet = useMemo(() => getMysterySetForConfig(selectedConfig), [selectedConfig]);
  const visibleFlow = useMemo(() => {
    const leaderFiltered = flow.filter((step) => showLeaderNotes || !step.leaderOnly);

    return showRepeatedPrayers
      ? leaderFiltered.flatMap((step) => expandRepeatedPrayerStep(step))
      : leaderFiltered;
  }, [flow, showLeaderNotes, showRepeatedPrayers]);
  const displayFlow = useMemo(() => {
    return visibleFlow.map((step, index) => ({
      step,
      stepNumber: step.prayer
        ? visibleFlow.slice(0, index + 1).filter((item) => item.prayer).length
      : undefined,
    }));
  }, [visibleFlow]);
  const hasScriptureReadings = useMemo(
    () => visibleFlow.some((step) => Boolean(step.mystery?.reading)),
    [visibleFlow],
  );
  const isSelectedBuiltIn = isBuiltInMysterySetRosaryConfig(selectedConfig);
  const isSelectedTodaysRosary = selectedConfig.id === todaysRosaryConfig.id;
  const modeLabel = isSelectedTodaysRosary
    ? "Today's mysteries"
    : isSelectedBuiltIn
      ? "Built-in mystery set"
      : selectedConfig.mysterySetMode === "today"
        ? "Today's mysteries"
        : "Manually selected";
  const dateLabel = new Intl.DateTimeFormat(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date());

  function selectConfig(id: string) {
    setSelectedConfigId(id);
    setExpandAll(false);
    setCollapseAll(false);
    const config =
      builtInConfigs.find((item) => item.id === id) ?? configs.find((item) => item.id === id);
    if (config) {
      if (!isBuiltInMysterySetRosaryConfig(config)) {
        setActiveRosaryConfig(config.id);
      }
      updateGuideQueryParam(config.id);
      setLargeText(config.preferences.defaultLargeText);
      setShowLeaderNotes(config.preferences.showLeaderNotes);
      setShowRepeatedPrayers(config.preferences.showRepeatedPrayersIndividually);
    }
  }

  function deleteGuide(id: string) {
    const guide = configs.find((config) => config.id === id);
    if (!guide || !window.confirm("Delete this guide? This cannot be undone.")) {
      return;
    }

    deleteRosaryConfig(id);
    const remaining = getSavedRosaryConfigs();
    setConfigs(remaining);

    if (selectedConfigId === id) {
      const next = remaining[0];
      if (next) {
        setSelectedConfigId(next.id);
        setActiveRosaryConfig(next.id);
        setLargeText(next.preferences.defaultLargeText);
        setShowLeaderNotes(next.preferences.showLeaderNotes);
        setShowRepeatedPrayers(next.preferences.showRepeatedPrayersIndividually);
      } else {
        setSelectedConfigId(todaysRosaryConfig.id);
        setLargeText(todaysRosaryConfig.preferences.defaultLargeText);
        setShowLeaderNotes(todaysRosaryConfig.preferences.showLeaderNotes);
        setShowRepeatedPrayers(todaysRosaryConfig.preferences.showRepeatedPrayersIndividually);
      }
    }
  }

  function handleExpandAll() {
    setExpandAll(true);
    setCollapseAll(false);
  }

  function handleCollapseAll() {
    setCollapseAll(true);
    setExpandAll(false);
  }

  function selectViewMode(mode: PrayerViewMode) {
    setViewMode(mode);
    updatePrayerViewModeQueryParam(mode);
  }

  return (
    <div className="space-y-4">
      <Card className="p-4">
        <div className="flex flex-col gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-gold-500">Praying</p>
            <h2 className="mt-1 text-2xl font-semibold leading-tight text-blue-900">
              {selectedConfig.name}
            </h2>
            <p className="mt-1 text-sm leading-6 text-slate-700">
              <strong>{mysterySet.title}</strong> - {modeLabel}
              {isSelectedTodaysRosary ? ` - ${dateLabel}` : ""}
            </p>
          </div>
          <div className="rounded-lg bg-cream-50 p-1" role="group" aria-label="Prayer view mode">
            <div className="grid grid-cols-2 gap-1">
              <button
                type="button"
                onClick={() => selectViewMode("scroll")}
                className={`step-prayer-mode-button ${
                  viewMode === "scroll"
                    ? "step-prayer-mode-button-active"
                    : "step-prayer-mode-button-idle"
                }`}
              >
                Read guide
              </button>
              <button
                type="button"
                onClick={() => selectViewMode("step")}
                className={`step-prayer-mode-button ${
                  viewMode === "step"
                    ? "step-prayer-mode-button-active"
                    : "step-prayer-mode-button-idle"
                }`}
              >
                Pray step by step
              </button>
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-blue-900" htmlFor="saved-rosary">
              Rosary guide
            </label>
            <select
              id="saved-rosary"
              value={selectedConfigId}
              onChange={(event) => selectConfig(event.target.value)}
              className="interactive-field mt-2 w-full rounded-md border border-blue-900/20 bg-white px-3 py-2.5 text-base"
            >
              <optgroup label="Built-in Rosaries">
                {builtInConfigs.map((config) => (
                  <option key={config.id} value={config.id}>
                    {config.name}
                  </option>
                ))}
              </optgroup>
              {configs.length > 0 ? (
                <optgroup label="Saved guides">
                  {configs.map((config) => (
                    <option key={config.id} value={config.id}>
                      {config.name}
                    </option>
                  ))}
                </optgroup>
              ) : null}
            </select>
            {configs.length === 0 ? (
              <p className="mt-3 text-sm leading-6 text-slate-700">
                No saved Rosary styles yet. All four built-in mystery sets are ready now, or you can{" "}
                <Link className="interactive-link font-semibold text-blue-900 underline" href="/builder">
                  build your own
                </Link>
                .
              </p>
            ) : null}
            {configs.length > 0 ? (
              <details className="mt-3 text-sm">
                <summary className="interactive-link cursor-pointer rounded-sm font-semibold text-blue-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-900/30 focus-visible:ring-offset-2 focus-visible:ring-offset-cream-50">
                  Manage saved guides
                </summary>
                <ul className="mt-2 space-y-2">
                  {configs.map((config) => (
                    <li key={config.id} className="flex items-center justify-between gap-3 rounded-md bg-cream-50 p-2.5">
                      <span className="font-medium text-slate-800">{config.name}</span>
                      <button
                        type="button"
                        onClick={() => deleteGuide(config.id)}
                        className="interactive-link font-semibold text-blue-900 underline focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-900/30 focus-visible:ring-offset-2 focus-visible:ring-offset-cream-50"
                      >
                        Delete
                      </button>
                    </li>
                  ))}
                </ul>
              </details>
            ) : null}
          </div>
          {viewMode === "scroll" ? (
            <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleExpandAll}
              className="interactive-button interactive-button-secondary rounded-full border border-blue-900/20 bg-white px-3 py-2 text-sm font-semibold text-blue-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-900/30 focus-visible:ring-offset-2 focus-visible:ring-offset-cream-50"
            >
              Expand all
            </button>
            <button
              type="button"
              onClick={handleCollapseAll}
              className="interactive-button interactive-button-secondary rounded-full border border-blue-900/20 bg-white px-3 py-2 text-sm font-semibold text-blue-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-900/30 focus-visible:ring-offset-2 focus-visible:ring-offset-cream-50"
            >
              Collapse all
            </button>
            <label className="flex items-center gap-2 rounded-full bg-cream-50 px-3 py-2 text-sm font-medium text-slate-800">
              <input
                type="checkbox"
                checked={largeText}
                onChange={(event) => setLargeText(event.target.checked)}
              />
              Large text
            </label>
            <label className="flex items-center gap-2 rounded-full bg-cream-50 px-3 py-2 text-sm font-medium text-slate-800">
              <input
                type="checkbox"
                checked={showRepeatedPrayers}
                onChange={(event) => setShowRepeatedPrayers(event.target.checked)}
              />
              Show each repeated prayer
            </label>
            <label className="flex items-center gap-2 rounded-full bg-cream-50 px-3 py-2 text-sm font-medium text-slate-800">
              <input
                type="checkbox"
                checked={showLeaderNotes}
                onChange={(event) => setShowLeaderNotes(event.target.checked)}
              />
              Leader notes
            </label>
            </div>
          ) : (
            <div className="flex flex-wrap gap-2">
              <label className="flex items-center gap-2 rounded-full bg-cream-50 px-3 py-2 text-sm font-medium text-slate-800">
                <input
                  type="checkbox"
                  checked={showLeaderNotes}
                  onChange={(event) => setShowLeaderNotes(event.target.checked)}
                />
                Leader notes
              </label>
            </div>
          )}
        </div>
      </Card>

      {viewMode === "step" ? (
        <>
          <StepByStepPrayerMode
            key={selectedConfig.id}
            config={selectedConfig}
            showLeaderNotes={showLeaderNotes}
          />
          {hasScriptureReadings ? <Rsv2ceCopyrightNotice /> : null}
        </>
      ) : (
        <>
          <ol className="space-y-3">
            {displayFlow.map(({ step, stepNumber }) => (
              <li key={step.id}>
                <PrayerFlowStep
                  step={step}
                  stepNumber={stepNumber}
                  largeText={largeText}
                  forceExpanded={expandAll}
                  forceCollapsed={collapseAll}
                />
              </li>
            ))}
          </ol>
          {hasScriptureReadings ? <Rsv2ceCopyrightNotice /> : null}
        </>
      )}
    </div>
  );
}

function updateGuideQueryParam(guideId: string) {
  const url = new URL(window.location.href);
  url.searchParams.set("guide", guideId);
  url.searchParams.delete("default");
  window.history.replaceState(null, "", `${url.pathname}${url.search}${url.hash}`);
}

function updatePrayerViewModeQueryParam(mode: PrayerViewMode) {
  const url = new URL(window.location.href);
  url.searchParams.set("mode", mode === "step" ? "step" : "read");
  window.history.replaceState(null, "", `${url.pathname}${url.search}${url.hash}`);
}

function PrayerFlowStep({
  step,
  stepNumber,
  largeText,
  forceExpanded,
  forceCollapsed,
}: {
  step: RenderedRosaryStep;
  stepNumber?: number;
  largeText: boolean;
  forceExpanded: boolean;
  forceCollapsed: boolean;
}) {
  if (step.prayer) {
    return (
      <CollapsiblePrayer
        prayer={step.prayer}
        title={step.repeatCount && step.repeatCount > 1 ? step.prayer.title : step.title}
        defaultCollapsed={step.defaultCollapsed}
        largeText={largeText}
        stepNumber={stepNumber}
        repeatCount={step.repeatCount}
        forceExpanded={forceExpanded}
        forceCollapsed={forceCollapsed}
      />
    );
  }

  if (step.leaderOnly) {
    return (
      <article className="rounded-lg border border-gold-500/50 bg-amber-50 p-4 shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-wide text-gold-500">Leader note</p>
        <h2 className="mt-1 text-lg font-semibold text-blue-900">{step.title}</h2>
        <p className="mt-2 text-base leading-7 text-slate-800">{step.text}</p>
      </article>
    );
  }

  if (step.type === "section-heading") {
    return (
      <div className="pt-2">
        <h2 className="border-b border-blue-900/10 pb-2 text-lg font-semibold text-blue-900">
          {step.title}
        </h2>
      </div>
    );
  }

  if (step.mystery) {
    return <MysteryPrayerCard mystery={step.mystery} largeText={largeText} />;
  }

  return (
    <article className="rounded-lg border border-blue-900/10 bg-white p-4 shadow-sm">
      <h2 className="text-lg font-semibold text-blue-900">{step.title}</h2>
      {step.text || step.description ? (
        <p className="mt-2 whitespace-pre-line text-base leading-7 text-slate-800">
          {step.text ?? step.description}
        </p>
      ) : null}
    </article>
  );
}
