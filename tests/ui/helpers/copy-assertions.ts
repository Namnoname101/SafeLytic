export const VIETNAMESE_CHARACTERS =
  /[ăâđêôơưàáảãạằắẳẵặầấẩẫậèẻẽẹềếểễệìíỉĩịòóỏõọồốổỗộờớởỡợùúủũụừứửữựỳýỷỹỵ]/i;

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
