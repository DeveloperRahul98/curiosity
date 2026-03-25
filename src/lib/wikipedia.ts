const WIKI_API = "https://en.wikipedia.org/api/rest_v1";
const WIKI_ACTION_API = "https://en.wikipedia.org/w/api.php";

/**
 * Strip HTML tags from Wikipedia content
 */
export function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, "").replace(/&quot;/g, '"').replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
}

export interface WikiSummary {
  title: string;
  displayTitle: string;
  description?: string;
  extract: string;
  extractHtml?: string;
  thumbnail?: {
    source: string;
    width: number;
    height: number;
  };
  originalImage?: {
    source: string;
    width: number;
    height: number;
  };
  contentUrls?: {
    desktop: { page: string };
    mobile: { page: string };
  };
  slug: string;
}

export interface WikiSearchResult {
  title: string;
  snippet: string;
  pageid: number;
  thumbnail?: string;
}

/**
 * Get a summary for a specific Wikipedia article
 */
export async function getWikiSummary(
  title: string
): Promise<WikiSummary | null> {
  try {
    const encoded = encodeURIComponent(title.replace(/ /g, "_"));
    const res = await fetch(`${WIKI_API}/page/summary/${encoded}`, {
      next: { revalidate: 86400 }, // cache 24 hours
    });
    if (!res.ok) return null;
    const data = await res.json();
    if (data.type === "disambiguation" || data.type === "no-extract")
      return null;
    return {
      ...data,
      displayTitle: stripHtml(data.titles?.display || data.title),
      slug: encodeURIComponent(data.title.replace(/ /g, "_")),
    };
  } catch {
    return null;
  }
}

/**
 * Search Wikipedia for articles matching a query
 */
export async function searchWikipedia(
  query: string,
  limit = 12
): Promise<WikiSearchResult[]> {
  try {
    const params = new URLSearchParams({
      action: "query",
      list: "search",
      srsearch: query,
      srlimit: String(limit),
      srnamespace: "0",
      srprop: "snippet",
      format: "json",
      origin: "*",
    });

    const res = await fetch(`${WIKI_ACTION_API}?${params}`, {
      next: { revalidate: 3600 }, // cache 1 hour
    });
    if (!res.ok) return [];
    const data = await res.json();

    const results: WikiSearchResult[] = data.query?.search || [];

    // Fetch thumbnails in parallel for all results
    const withThumbnails = await Promise.all(
      results.map(async (r) => {
        const summary = await getWikiSummary(r.title);
        return {
          ...r,
          thumbnail: summary?.thumbnail?.source,
        };
      })
    );

    return withThumbnails;
  } catch {
    return [];
  }
}

/**
 * Get full article sections from Wikipedia for a richer "Dive Deeper"
 */
export async function getWikiSections(
  title: string
): Promise<string[]> {
  try {
    const params = new URLSearchParams({
      action: "query",
      titles: title,
      prop: "extracts",
      exintro: "false",
      explaintext: "true",
      exsectionformat: "plain",
      format: "json",
      origin: "*",
    });

    const res = await fetch(`${WIKI_ACTION_API}?${params}`, {
      next: { revalidate: 86400 },
    });
    if (!res.ok) return [];
    const data = await res.json();
    const pages = data.query?.pages;
    if (!pages) return [];

    const page = Object.values(pages)[0] as { extract?: string };
    if (!page?.extract) return [];

    // Split into paragraphs and take the first few meaningful ones
    const paragraphs = page.extract
      .split("\n\n")
      .map((p: string) => p.trim())
      .filter((p: string) => p.length > 80)
      .slice(0, 5);

    return paragraphs;
  } catch {
    return [];
  }
}