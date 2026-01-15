// src/utils/text.js
export const normalizeText = (text = "") => {
  return String(text)
    .replace(/Â/g, " ")
    .replace(/â/g, "-")
    .replace(/\u00a0/g, " ")
    .replace(/\s+/g, " ")
    .trim();
};

export const splitToPoints = (text = "") => {
  const t = normalizeText(text);
  if (!t) return [];

  // 1) kalau ada newline, coba pecah per baris
  if (t.includes("\n")) {
    const lines = t
      .split("\n")
      .map((x) => normalizeText(x))
      .filter(Boolean);
    if (lines.length > 1) return lines;
  }

  // 2) bullet list: • atau - atau –
  if (t.includes("•") || t.includes(" - ") || t.includes(" – ")) {
    const parts = t
      .split(/(?:•|\s-\s|\s–\s)/g)
      .map((x) => normalizeText(x))
      .filter(Boolean);
    if (parts.length > 1) return parts;
  }

  // 3) numbering: 1. / 1) / 1:
  const numbered = t
    .split(/(?:^|\s)(?:\d+[\.\)\:])\s+/g)
    .map((x) => normalizeText(x))
    .filter(Boolean);

  if (numbered.length > 1) return numbered;

  // fallback: tetap 1 poin
  return [t];
};

export const makeShortDesc = (definition = "") => {
  const clean = normalizeText(definition);
  if (!clean) return "";
  const dotIndex = clean.indexOf(".");
  if (dotIndex === -1) {
    return clean.slice(0, 200) + (clean.length > 200 ? "..." : "");
  }
  return clean.slice(0, dotIndex + 1);
};
