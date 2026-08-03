import { getTodaysMysteries } from "@/lib/rosary/getTodaysMysteries";
import {
  createDefaultUserConfigFromTemplate,
  defaultClosingPrayerIds,
  normalizeRosaryConfig,
} from "@/lib/rosary/configUtils";
import { todaysRosaryGuideParam } from "@/lib/rosary/todaysRosaryRoutes";
import type { UserRosaryConfig } from "@/lib/rosary/types";

const todaysRosaryBuiltInIdPrefix = "builtin-todays-rosary-";

export function createTodaysRosaryConfig(date = new Date()): UserRosaryConfig {
  const mysterySet = getTodaysMysteries(date);
  const dateKey = formatLocalDateKey(date);
  const now = date.toISOString();
  const baseConfig = createDefaultUserConfigFromTemplate("standard-rosary");

  return normalizeRosaryConfig({
    ...baseConfig,
    id: `${todaysRosaryBuiltInIdPrefix}${dateKey}`,
    name: "Today's Rosary",
    createdAt: now,
    updatedAt: now,
    selectedMysterySetId: mysterySet.id,
    mysterySetMode: "today",
    selectedClosingPrayerIds: defaultClosingPrayerIds,
    saintInvocations: {
      enabled: false,
      saints: [],
      selectedSaintIds: [],
      customSaintInvocations: [],
    },
    customGuidance: [],
    preferences: {
      defaultLargeText: true,
      defaultCollapseKnownPrayers: true,
      showLeaderNotes: false,
      includeOptionalClosingPrayers: defaultClosingPrayerIds,
      showRepeatedPrayersIndividually: false,
      includeScriptureReadings: true,
    },
    prayerLanguageById: {},
    guideFlowEdits: undefined,
  });
}

export function isBuiltInTodaysRosaryConfig(config: Pick<UserRosaryConfig, "id">): boolean {
  return config.id.startsWith(todaysRosaryBuiltInIdPrefix);
}

export function isTodaysRosaryRequest(params: URLSearchParams): boolean {
  return (
    params.get("guide") === todaysRosaryGuideParam ||
    params.get("default") === todaysRosaryGuideParam
  );
}

function formatLocalDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}
