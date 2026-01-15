// frontend/src/utils/text.js

export function truncate(text = "", max = 280) {
  const t = String(text ?? "").trim();
  if (t.length <= max) return t;
  return t.slice(0, max).trim() + "...";
}

export function toPoints(text = "") {
  const t = String(text ?? "").replace(/\r/g, "").trim();
  if (!t) return [];

  // Deteksi apakah terlihat seperti list
  const looksLikeList =
    t.includes("\n") || t.includes("•") || /\b\d+\.\s/.test(t) || t.includes(" - ");

  if (!looksLikeList) return [];

  const parts = t
    .split(/\n+|•|\s-\s|\b\d+\.\s+/g)
    .map((s) => s.trim())
    .filter(Boolean);

  return parts.length >= 2 ? parts : [];
}
