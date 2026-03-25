const DICT_API = "https://api.dictionaryapi.dev/api/v2/entries";
const TRANSLATE_API = "https://api.mymemory.translated.net/get";

export interface DictPhonetic {
  text?: string;
  audio?: string;
}

export interface DictDefinition {
  definition: string;
  example?: string;
  synonyms: string[];
  antonyms: string[];
}

export interface DictMeaning {
  partOfSpeech: string;
  definitions: DictDefinition[];
  synonyms: string[];
  antonyms: string[];
}

export interface DictEntry {
  word: string;
  phonetic?: string;
  phonetics: DictPhonetic[];
  meanings: DictMeaning[];
  sourceUrls?: string[];
}

export interface Translation {
  langCode: string;
  langName: string;
  text: string;
}

export const supportedLanguages = [
  { code: "es", name: "Spanish" },
  { code: "fr", name: "French" },
  { code: "de", name: "German" },
  { code: "it", name: "Italian" },
  { code: "pt", name: "Portuguese" },
  { code: "hi", name: "Hindi" },
  { code: "zh", name: "Chinese" },
  { code: "ja", name: "Japanese" },
  { code: "ko", name: "Korean" },
  { code: "ar", name: "Arabic" },
  { code: "ru", name: "Russian" },
  { code: "nl", name: "Dutch" },
  { code: "tr", name: "Turkish" },
  { code: "ta", name: "Tamil" },
  { code: "te", name: "Telugu" },
];

/**
 * Fetch English dictionary definition
 */
export async function getDefinition(
  word: string
): Promise<DictEntry | null> {
  try {
    const res = await fetch(`${DICT_API}/en/${encodeURIComponent(word)}`, {
      next: { revalidate: 86400 },
    });
    if (!res.ok) return null;
    const data = await res.json();
    if (!Array.isArray(data) || data.length === 0) return null;
    return data[0] as DictEntry;
  } catch {
    return null;
  }
}

/**
 * Translate a word/phrase to a target language
 */
export async function translateWord(
  word: string,
  targetLang: string
): Promise<string | null> {
  try {
    const params = new URLSearchParams({
      q: word,
      langpair: `en|${targetLang}`,
    });
    const res = await fetch(`${TRANSLATE_API}?${params}`, {
      next: { revalidate: 86400 },
    });
    if (!res.ok) return null;
    const data = await res.json();
    if (data.responseStatus !== 200) return null;
    return data.responseData?.translatedText || null;
  } catch {
    return null;
  }
}

/**
 * Translate a word to multiple languages in parallel
 */
export async function getTranslations(
  word: string,
  languages?: typeof supportedLanguages
): Promise<Translation[]> {
  const langs = languages || supportedLanguages;

  const results = await Promise.allSettled(
    langs.map(async (lang) => {
      const text = await translateWord(word, lang.code);
      return {
        langCode: lang.code,
        langName: lang.name,
        text: text || "",
      };
    })
  );

  return results
    .filter(
      (r): r is PromiseFulfilledResult<Translation> =>
        r.status === "fulfilled" && r.value.text !== ""
    )
    .map((r) => r.value);
}
