import { mysterySets } from "@/content/mysteries";
import { getTodaysMysteries } from "@/lib/rosary/getTodaysMysteries";
import {
  createDefaultUserConfigFromTemplate,
  defaultClosingPrayerIds,
  normalizeRosaryConfig,
} from "@/lib/rosary/configUtils";
import { todaysRosaryGuideParam } from "@/lib/rosary/todaysRosaryRoutes";
import type { MysterySet, MysterySetId, UserRosaryConfig } from "@/lib/rosary/types";

export const builtInMysterySetGuideIds = {
  joyful: "builtin-joyful",
  luminous: "builtin-luminous",
  sorrowful: "builtin-sorrowful",
  glorious: "builtin-glorious",
} as const satisfies Record<MysterySetId, string>;

const builtInMysterySetGuideIdSet = new Set<string>(Object.values(builtInMysterySetGuideIds));

export function createBuiltInMysterySetRosaryConfigs(date = new Date()): UserRosaryConfig[] {
  const todaysMysterySet = getTodaysMysteries(date);
  const orderedMysterySets = [
    todaysMysterySet,
    ...mysterySets.filter((mysterySet) => mysterySet.id !== todaysMysterySet.id),
  ];

  return orderedMysterySets.map((mysterySet) =>
    createBuiltInMysterySetRosaryConfig(mysterySet, mysterySet.id === todaysMysterySet.id, date),
  );
}

export function isBuiltInMysterySetRosaryConfig(config: Pick<UserRosaryConfig, "id">): boolean {
  return builtInMysterySetGuideIdSet.has(config.id);
}

export function resolveInitialPrayConfig({
  params,
  builtInConfigs,
  savedConfigs,
  activeConfig,
}: {
  params: URLSearchParams;
  builtInConfigs: UserRosaryConfig[];
  savedConfigs: UserRosaryConfig[];
  activeConfig?: UserRosaryConfig;
}): UserRosaryConfig {
  const requestedGuide = params.get("guide") ?? params.get("default");
  const requestedBuiltIn =
    requestedGuide === todaysRosaryGuideParam
      ? builtInConfigs[0]
      : builtInConfigs.find((config) => config.id === requestedGuide);

  if (requestedBuiltIn) {
    return requestedBuiltIn;
  }

  const requestedSavedConfig = savedConfigs.find((config) => config.id === requestedGuide);

  return requestedSavedConfig ?? activeConfig ?? savedConfigs[0] ?? builtInConfigs[0];
}

function createBuiltInMysterySetRosaryConfig(
  mysterySet: MysterySet,
  isTodaysMysterySet: boolean,
  date: Date,
): UserRosaryConfig {
  const now = date.toISOString();
  const baseConfig = createDefaultUserConfigFromTemplate("standard-rosary");

  return normalizeRosaryConfig({
    ...baseConfig,
    id: builtInMysterySetGuideIds[mysterySet.id],
    name: isTodaysMysterySet ? `Today’s Rosary — ${mysterySet.title}` : mysterySet.title,
    createdAt: now,
    updatedAt: now,
    selectedMysterySetId: mysterySet.id,
    mysterySetMode: "manual",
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
