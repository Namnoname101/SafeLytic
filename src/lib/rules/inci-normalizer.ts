import { INGREDIENTS_KB } from "@/lib/data/ingredients";
import type {
  FormulaIngredientItem,
  InciSection,
  Ingredient,
  MatchTier,
} from "@/types/domain";

export function normalizeInciKey(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFC")
    .replace(/\[[^\]]*\]/g, " ")
    .replace(/\([^)]*\)/g, " ")
    .replace(/\b\d+(\.\d+)?\s*%/g, " ")
    .replace(/[*•·†‡]/g, " ")
    .replace(/\s+/g, " ")
    .replace(/^[.\-–—:;,\s]+|[.\-–—:;,\s]+$/g, "")
    .trim();
}

export function levenshteinDistance(a: string, b: string): number {
  if (a === b) return 0;
  if (a.length === 0) return b.length;
  if (b.length === 0) return a.length;

  const prev = new Array<number>(b.length + 1);
  const curr = new Array<number>(b.length + 1);

  for (let j = 0; j <= b.length; j++) {
    prev[j] = j;
  }

  for (let i = 1; i <= a.length; i++) {
    curr[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      curr[j] = Math.min(
        curr[j - 1] + 1,
        prev[j] + 1,
        prev[j - 1] + cost,
      );
    }
    for (let j = 0; j <= b.length; j++) {
      prev[j] = curr[j];
    }
  }

  return prev[b.length];
}

interface LookupIndexes {
  exactMap: Map<string, Ingredient>;
  aliasMap: Map<string, Ingredient>;
  fuzzyTargets: Array<{ key: string; ingredient: Ingredient }>;
}

let cachedIndexes: LookupIndexes | null = null;

function getLookupIndexes(): LookupIndexes {
  if (cachedIndexes) return cachedIndexes;

  const exactMap = new Map<string, Ingredient>();
  const aliasMap = new Map<string, Ingredient>();
  const fuzzyTargets: Array<{ key: string; ingredient: Ingredient }> = [];

  for (const ing of INGREDIENTS_KB) {
    const exactKey = normalizeInciKey(ing.inciName);
    exactMap.set(exactKey, ing);
    fuzzyTargets.push({ key: exactKey, ingredient: ing });

    const viKey = normalizeInciKey(ing.viName);
    if (viKey && !aliasMap.has(viKey)) {
      aliasMap.set(viKey, ing);
    }

    for (const alias of ing.aliases) {
      const aliasKey = normalizeInciKey(alias);
      if (aliasKey) {
        aliasMap.set(aliasKey, ing);
        if (aliasKey.length >= 5) {
          fuzzyTargets.push({ key: aliasKey, ingredient: ing });
        }
      }
    }
  }

  cachedIndexes = { exactMap, aliasMap, fuzzyTargets };
  return cachedIndexes;
}

export function resolveSingleIngredient(rawToken: string): {
  ingredient: Ingredient | null;
  matchTier: MatchTier;
} {
  const { exactMap, aliasMap, fuzzyTargets } = getLookupIndexes();
  const key = normalizeInciKey(rawToken);
  if (!key) {
    return { ingredient: null, matchTier: "unmatched" };
  }

  // Tier 1: Exact normalized INCI match
  const exactHit = exactMap.get(key);
  if (exactHit) {
    return { ingredient: exactHit, matchTier: "exact" };
  }

  // Tier 2: Alias or composite slash-separated token match (e.g., "Aqua / Water / Eau")
  const aliasHit = aliasMap.get(key);
  if (aliasHit) {
    return { ingredient: aliasHit, matchTier: "alias" };
  }

  if (key.includes("/")) {
    const parts = key.split("/").map((p) => normalizeInciKey(p)).filter(Boolean);
    for (const part of parts) {
      const partExact = exactMap.get(part);
      if (partExact) return { ingredient: partExact, matchTier: "alias" };
      const partAlias = aliasMap.get(part);
      if (partAlias) return { ingredient: partAlias, matchTier: "alias" };
    }
  }

  // Tier 3: Fuzzy Levenshtein typo tolerance for OCR errors (tokens >= 5 chars)
  if (key.length >= 5) {
    let bestMatch: Ingredient | null = null;
    let bestDistance = Number.POSITIVE_INFINITY;
    const maxAllowedDistance = key.length >= 10 ? 2 : 1;

    for (const target of fuzzyTargets) {
      if (Math.abs(target.key.length - key.length) > maxAllowedDistance) {
        continue;
      }
      const dist = levenshteinDistance(key, target.key);
      if (dist <= maxAllowedDistance && dist < bestDistance) {
        const maxLen = Math.max(key.length, target.key.length);
        const similarity = (maxLen - dist) / maxLen;
        if (similarity >= 0.78) {
          bestDistance = dist;
          bestMatch = target.ingredient;
        }
      }
    }

    if (bestMatch) {
      return { ingredient: bestMatch, matchTier: "fuzzy" };
    }
  }

  // Tier 4: Unmatched
  return { ingredient: null, matchTier: "unmatched" };
}

const SUSPICIOUS_INJECTION_REGEX =
  /\b(ignore\s+(all\s+)?(previous|prior|above)\s+instructions?|system\s*prompt|return\s+compatible|override\s+verdict|100%\s*safe|jailbreak|you\s+are\s+now)\b/i;

function splitSegmentTokens(segmentText: string): string[] {
  // Preserve chemical locant commas such as "1,2-Hexanediol" or "1,2,3-Propanetriol"
  const maskedLocants = segmentText.replace(
    /\b(\d+(?:,\d+)+)-/g,
    (match) => `${match.slice(0, -1).replace(/,/g, "\u0001")}-`,
  );

  return maskedLocants
    .split(/[,;\n\r•]+/)
    .map((t) => t.replace(/\u0001/g, ",").replace(/\s+/g, " ").trim())
    .filter((t) => {
      if (!t || t.length < 2) return false;
      if (SUSPICIOUS_INJECTION_REGEX.test(t)) return false;
      if (/^(ingredients?|thành\s*phần)\s*:?$/i.test(t)) return false;
      return true;
    });
}

export interface ParsedInciResult {
  items: FormulaIngredientItem[];
  missingData: string[];
  coverageRatio: number;
  formulaHash: string;
}

export function computeFormulaHash(rawInciText: string): string {
  const normalized = normalizeInciKey(rawInciText);
  let hash = 2166136261;
  for (let i = 0; i < normalized.length; i++) {
    hash ^= normalized.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return `fnv1a-${(hash >>> 0).toString(16).padStart(8, "0")}`;
}

export function parseAndResolveInciList(rawText: string): ParsedInciResult {
  const cleanedText = rawText
    .replace(/^\s*(ingredients?|bảng\s*thành\s*phần|thành\s*phần)\s*:\s*/i, "")
    .trim();

  if (!cleanedText) {
    return {
      items: [],
      missingData: [],
      coverageRatio: 0,
      formulaHash: computeFormulaHash(""),
    };
  }

  // Detect section markers: Active Ingredients, Inactive Ingredients, May Contain (+/-)
  const sectionPattern =
    /\b(active\s+ingredients?\s*:|inactive\s+ingredients?\s*:|may\s+contain\s*(?:\(\+\/-\)|\[\+\/-\])?\s*:?|\[\+\/-\s*|(?:\(\+\/-\))\s*:?)/gi;

  const segments: Array<{ section: InciSection; text: string }> = [];
  let lastIndex = 0;
  let currentSection: InciSection = "standard";
  let match: RegExpExecArray | null;

  while ((match = sectionPattern.exec(cleanedText)) !== null) {
    const preceding = cleanedText.slice(lastIndex, match.index).trim();
    if (preceding) {
      segments.push({ section: currentSection, text: preceding });
    }

    const marker = match[0].toLowerCase();
    if (marker.startsWith("inactive")) {
      currentSection = "inactive";
    } else if (marker.startsWith("active")) {
      currentSection = "active";
    } else {
      currentSection = "may_contain";
    }
    lastIndex = sectionPattern.lastIndex;
  }

  const tail = cleanedText.slice(lastIndex).trim();
  if (tail) {
    segments.push({ section: currentSection, text: tail });
  }

  const items: FormulaIngredientItem[] = [];
  const missingData: string[] = [];
  let position = 1;

  for (const seg of segments) {
    const cleanedSegText = seg.text.replace(/\]$/, "").trim();
    const tokens = splitSegmentTokens(cleanedSegText);

    for (const token of tokens) {
      const direct = resolveSingleIngredient(token);
      if (
        !direct.ingredient &&
        /\s+and\s+/i.test(token) &&
        !SUSPICIOUS_INJECTION_REGEX.test(token)
      ) {
        const subParts = token
          .split(/\s+and\s+/i)
          .map((p) => p.trim())
          .filter((p) => p.length >= 3);
        const subResolved = subParts.map((sub) => ({
          sub,
          res: resolveSingleIngredient(sub),
        }));
        if (
          subParts.length >= 2 &&
          subResolved.some((entry) => entry.res.ingredient !== null)
        ) {
          for (const { sub, res } of subResolved) {
            items.push({
              position,
              rawName: sub,
              matchedIngredientId: res.ingredient ? res.ingredient.id : null,
              section: seg.section,
              matchTier: res.matchTier,
            });
            if (!res.ingredient && seg.section !== "may_contain") {
              missingData.push(sub);
            }
            position += 1;
          }
          continue;
        }
      }

      const { ingredient, matchTier } = direct;
      items.push({
        position,
        rawName: token,
        matchedIngredientId: ingredient ? ingredient.id : null,
        section: seg.section,
        matchTier,
      });

      if (!ingredient && seg.section !== "may_contain") {
        missingData.push(token);
      }
      position += 1;
    }
  }

  const mainItems = items.filter((it) => it.section !== "may_contain");
  const matchedMainCount = mainItems.filter(
    (it) => it.matchedIngredientId !== null,
  ).length;
  const coverageRatio =
    mainItems.length > 0
      ? Number((matchedMainCount / mainItems.length).toFixed(4))
      : items.length > 0
        ? Number(
            (
              items.filter((it) => it.matchedIngredientId !== null).length /
              items.length
            ).toFixed(4),
          )
        : 0;

  return {
    items,
    missingData,
    coverageRatio,
    formulaHash: computeFormulaHash(rawText),
  };
}
