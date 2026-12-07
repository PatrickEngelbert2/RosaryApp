export type DevotionalArtwork = {
  id: string;
  title: string;
  credit: string;
  year?: number;
  imagePath: string;
  width: number;
  height: number;
  alt: string;
  rights: "cc-by-sa-4.0" | "cc0" | "us-public-domain" | "ai-generated";
  license: string;
  licenseUrl?: string;
  sources: { label: string; href: string }[];
  modifications: string;
};

export type DevotionalPrayer = {
  id: string;
  title: string;
  description: string;
  paragraphs: string[];
  afterPrayer?: { text: string; href: string };
  source: {
    publication: string;
    author: string;
    translator?: string;
    publisher: string;
    year: number;
    url: string;
    printedPages: string;
    rights: "us-public-domain" | "used-by-permission";
    rightsNote: string;
    note?: string;
  };
};

export type PrayerCardCollection = {
  slug: string;
  title: string;
  subtitle?: string;
  religiousTitle?: string;
  facts?: { label: string; value: string }[];
  description: string;
  defaultArtworkId: string;
  defaultPrayerId: string;
  artwork: [DevotionalArtwork, ...DevotionalArtwork[]];
  prayers: [DevotionalPrayer, ...DevotionalPrayer[]];
  theme: "rose" | "marian" | "carmelite";
  education: { question: string; answer: string }[];
  furtherReading?: { label: string; href: string };
};
