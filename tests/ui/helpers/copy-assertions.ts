import { readFileSync } from "node:fs";

export const VIETNAMESE_CHARACTERS =
  /[ăâđêôơưàáảãạằắẳẵặầấẩẫậèẻẽẹềếểễệìíỉĩịòóỏõọồốổỗộờớởỡợùúủũụừứửữựỳýỷỹỵ]/i;

// "VD:" is the Vietnamese "e.g." and carries no diacritics.
const VIETNAMESE_EXAMPLE_PREFIX = /\bVD:/;

const COMMENT_LINE = /^(\/\/|\/\*|\*|\{\/\*)/;

export function collectStrings(value: unknown): string[] {
  if (typeof value === "string") return [value];
  if (value && typeof value === "object") {
    return Object.values(value).flatMap(collectStrings);
  }
  return [];
}

export function findVietnameseStrings(value: unknown): string[] {
  return collectStrings(value).filter((text) => VIETNAMESE_CHARACTERS.test(text));
}

/** Source lines with Vietnamese text, skipping comments and the allowed stored-data values. */
export function hardCodedVietnameseLines(
  path: string,
  allowedValues: readonly string[] = [],
): string[] {
  return readFileSync(path, "utf8")
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => VIETNAMESE_CHARACTERS.test(line) || VIETNAMESE_EXAMPLE_PREFIX.test(line))
    .filter((line) => !COMMENT_LINE.test(line))
    .filter((line) => !allowedValues.some((value) => line.includes(value)));
}
