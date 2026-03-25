import { getWikiSummary } from "./wikipedia";

export interface CompareItem {
  title: string;
  description: string;
  image?: string;
  extract: string;
  url?: string;
}

export const popularComparisons = [
  { a: "Mars", b: "Earth" },
  { a: "DNA", b: "RNA" },
  { a: "Black Hole", b: "Neutron Star" },
  { a: "Mitosis", b: "Meiosis" },
  { a: "Virus", b: "Bacteria" },
  { a: "Alligator", b: "Crocodile" },
  { a: "Ocean", b: "Sea" },
  { a: "Asteroid", b: "Comet" },
  { a: "Weather", b: "Climate" },
  { a: "Tornado", b: "Hurricane" },
  { a: "Fusion", b: "Fission" },
  { a: "Stalactite", b: "Stalagmite" },
];

export async function getCompareData(
  titleA: string,
  titleB: string
): Promise<{ a: CompareItem | null; b: CompareItem | null }> {
  const [summaryA, summaryB] = await Promise.all([
    getWikiSummary(titleA),
    getWikiSummary(titleB),
  ]);

  const toItem = (
    summary: Awaited<ReturnType<typeof getWikiSummary>>,
    title: string
  ): CompareItem | null => {
    if (!summary) return null;
    return {
      title: summary.displayTitle || title,
      description: summary.description || "",
      image: summary.originalImage?.source || summary.thumbnail?.source,
      extract: summary.extract,
      url: summary.contentUrls?.desktop?.page,
    };
  };

  return {
    a: toItem(summaryA, titleA),
    b: toItem(summaryB, titleB),
  };
}
