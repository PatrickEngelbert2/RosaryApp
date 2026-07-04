export type RosaryMapPart = {
  id: string;
  title: string;
  shortLabel: string;
  whatItIs: string;
  usualPrayer: string;
  whyItMatters: string;
  requiredOrOptional: string;
  beginnerTip?: string;
};

export const rosaryMapParts = [
  {
    id: "crucifix",
    title: "The Crucifix",
    shortLabel: "Crucifix",
    usualPrayer: "Sign of the Cross and Apostles' Creed",
    whatItIs: "The Rosary usually begins at the crucifix.",
    whyItMatters:
      "The Crucifix reminds us that Christian prayer begins with Christ: his Cross, death, and Resurrection.",
    requiredOrOptional:
      "Beginning with the Sign of the Cross is standard. The Apostles' Creed is customary in the Rosary.",
    beginnerTip:
      "If you do not know the Creed yet, you can read it slowly from the guide.",
  },
  {
    id: "first-large-bead",
    title: "The First Large Bead",
    shortLabel: "First large bead",
    usualPrayer: "Our Father",
    whatItIs: "After the Creed, the first large bead marks an Our Father.",
    whyItMatters:
      "The Our Father is the prayer Jesus taught his disciples.",
    requiredOrOptional: "This is part of the standard opening of the Rosary.",
  },
  {
    id: "opening-hail-marys",
    title: "Three Opening Hail Marys",
    shortLabel: "Three Hail Marys",
    usualPrayer: "Three Hail Marys, traditionally for faith, hope, and charity",
    whatItIs:
      "These three small beads come near the beginning of the Rosary.",
    whyItMatters:
      "They ask for growth in the theological virtues: faith, hope, and charity.",
    requiredOrOptional: "Common in the standard Rosary opening.",
    beginnerTip:
      "After these opening beads, the Rosary moves to another large bead before the centerpiece and the five decades.",
  },
  {
    id: "centerpiece",
    title: "The Centerpiece",
    shortLabel: "Centerpiece",
    usualPrayer:
      "Glory Be, then the first mystery is introduced nearby depending on custom",
    whatItIs:
      "The centerpiece or medal is the physical point where the opening strand meets the main loop.",
    whyItMatters:
      "It helps mark the transition from the opening prayers into meditation on the mysteries.",
    requiredOrOptional:
      "Most physical rosaries have a centerpiece, but the shape and artwork can vary.",
  },
  {
    id: "mystery",
    title: "The Mystery",
    shortLabel: "Mystery",
    usualPrayer: "Announce the mystery and meditate on it during the decade.",
    whatItIs:
      "The mystery is not a bead. It is the moment from the life of Jesus and Mary that you meditate on during a decade.",
    whyItMatters:
      "The Rosary is not only repeating prayers. It is meditation on Christ.",
    requiredOrOptional: "Meditating on the mysteries is central to the Rosary.",
    beginnerTip:
      "You do not have to imagine everything perfectly. Gently keep the mystery in mind.",
  },
  {
    id: "decade-large-bead",
    title: "Large Bead of a Decade",
    shortLabel: "Decade large bead",
    usualPrayer: "Our Father",
    whatItIs:
      "Each decade begins with a large bead for the Our Father, including the large bead reached after the three opening Hail Marys before the centerpiece.",
    whyItMatters:
      "The Our Father begins each decade by turning us toward the Father.",
    requiredOrOptional: "Part of each standard decade.",
  },
  {
    id: "ten-small-beads",
    title: "Ten Hail Mary Beads",
    shortLabel: "Ten Hail Marys",
    usualPrayer: "Ten Hail Marys",
    whatItIs: "The ten small beads make up the main body of each decade.",
    whyItMatters:
      "The repetition gives a rhythm of prayer while meditating on the mystery.",
    requiredOrOptional: "Part of each standard decade.",
    beginnerTip:
      "If you do not have beads, the app's step-by-step mode can count these for you.",
  },
  {
    id: "between-decades",
    title: "Between Decades",
    shortLabel: "Between decades",
    usualPrayer: "Glory Be, often followed by the Fatima Prayer",
    whatItIs:
      "After the ten Hail Marys of a decade, Catholics usually pray the Glory Be. Many groups also add the Fatima Prayer here.",
    whyItMatters:
      "The Glory Be praises the Trinity. The Fatima Prayer is a common optional prayer asking Jesus for mercy.",
    requiredOrOptional: "Glory Be is standard. Fatima Prayer is common but optional.",
  },
  {
    id: "closing-prayers",
    title: "Closing Prayers",
    shortLabel: "Closing prayers",
    usualPrayer: "Hail Holy Queen and other customary closing prayers",
    whatItIs:
      "After the five decades, many Catholics end with the Hail Holy Queen and other closing prayers. This is a closing custom, not another decade.",
    whyItMatters:
      "The closing prayers gather the devotion of the Rosary and ask for Mary's intercession.",
    requiredOrOptional:
      "Common and traditional, but exact closing prayers vary by group.",
  },
  {
    id: "saint-invocations",
    title: "Saint Invocations",
    shortLabel: "Saint invocations",
    usualPrayer: "Saint Joseph, pray for us.",
    whatItIs:
      "Some groups add short petitions asking saints to pray for us, usually near the end of the Rosary.",
    whyItMatters:
      "Catholics believe the saints are alive in Christ and can pray with us and for us.",
    requiredOrOptional: "Optional. Some groups include saint invocations, and some do not.",
    beginnerTip:
      "This is intercession, not worship. Catholics worship God alone.",
  },
] as const satisfies ReadonlyArray<RosaryMapPart>;

export type RosaryMapPartId = (typeof rosaryMapParts)[number]["id"];

export function getRosaryMapPartById(id: string): RosaryMapPart {
  return rosaryMapParts.find((part) => part.id === id) ?? rosaryMapParts[0];
}

export function getNextRosaryMapPartId(id: string): RosaryMapPartId {
  const currentIndex = rosaryMapParts.findIndex((part) => part.id === id);
  const nextIndex = currentIndex < 0 ? 0 : (currentIndex + 1) % rosaryMapParts.length;

  return rosaryMapParts[nextIndex].id;
}

export function getPreviousRosaryMapPartId(id: string): RosaryMapPartId {
  const currentIndex = rosaryMapParts.findIndex((part) => part.id === id);
  const previousIndex =
    currentIndex < 0
      ? 0
      : (currentIndex - 1 + rosaryMapParts.length) % rosaryMapParts.length;

  return rosaryMapParts[previousIndex].id;
}
