// Shared by the phone, room, and host pages. Order = group index used by the API.
// In "by size" mode shapes open in this order, so the first ones are the most distinct. Max 20.
window.PROOF_SHAPES = [
  { name: "Yellow Triangle", color: "#FEF852", d: "M50 8 L94 88 L6 88 Z" },
  { name: "Pink Circle",     color: "#FF5FA2", d: "M50 8 A42 42 0 1 1 49.99 8 Z" },
  { name: "Blue Square",     color: "#3B6CFF", d: "M12 12 H88 V88 H12 Z" },
  { name: "Green Star",      color: "#22C55E", d: "M50 6 L61.8 36.6 L94 37.8 L68.6 58.2 L77.6 90 L50 71.6 L22.4 90 L31.4 58.2 L6 37.8 L38.2 36.6 Z" },
  { name: "Orange Hexagon",  color: "#FF8A00", d: "M50 6 L88 28 L88 72 L50 94 L12 72 L12 28 Z" },
  { name: "Purple Diamond",  color: "#9B6BFF", d: "M50 4 L92 50 L50 96 L8 50 Z" },
  { name: "Red Heart",       color: "#F03E3E", d: "M50 90 C20 70 4 52 8 32 C12 12 38 8 50 28 C62 8 88 12 92 32 C96 52 80 70 50 90 Z" },
  { name: "Teal Pentagon",   color: "#14B8A6", d: "M50 6 L94 38 L77 92 L23 92 L6 38 Z" },
  { name: "Sky Arch",        color: "#7DD3FC", d: "M6 84 A44 44 0 0 1 94 84 Z" },
  { name: "Black Bolt",      color: "#111111", d: "M58 4 L16 56 L46 56 L38 96 L84 40 L54 40 Z" },
  { name: "Coral Hourglass", color: "#FF7F6B", d: "M14 8 H86 L56 50 L86 92 H14 L44 50 Z" },
  { name: "Navy Moon",       color: "#1E3A8A", d: "M66 8 A44 44 0 1 0 94 66 A34 34 0 0 1 66 8 Z" },
  { name: "Brown Octagon",   color: "#9A6A3A", d: "M32 6 H68 L94 32 V68 L68 94 H32 L6 68 V32 Z" },
  { name: "Magenta Drop",    color: "#D946EF", d: "M50 4 C50 4 84 44 84 62 A34 34 0 0 1 16 62 C16 44 50 4 50 4 Z" },
  { name: "Lime Arrow",      color: "#B5E61D", d: "M6 34 H52 V12 L94 50 L52 88 V66 H6 Z" },
  { name: "Gray Bowtie",     color: "#A3A9B5", d: "M8 14 L50 40 L92 14 V86 L50 60 L8 86 Z" },
  { name: "Blue Ring",       color: "#3B6CFF", d: "M50 6 A44 44 0 1 1 49.99 6 Z M50 30 A20 20 0 1 0 50.01 30 Z" },
  { name: "Green Leaf",      color: "#22C55E", d: "M8 92 C8 40 40 8 92 8 C92 60 60 92 8 92 Z" },
  { name: "Purple Chevron",  color: "#9B6BFF", d: "M6 18 L50 50 L94 18 V50 L50 82 L6 50 Z" },
  { name: "Pink Trapezoid",  color: "#FF5FA2", d: "M28 16 H72 L94 84 H6 Z" }
];
window.DEFAULT_PROMPT = window.DEFAULT_PROMPT || "Tonight's prompt goes here";
window.isPlaceholderPrompt = function (v) {
  const t = String(v == null ? '' : v).trim();
  return !t || t === window.DEFAULT_PROMPT || /^\s*\[.*\]\s*$/.test(t);
};
window.shapeSVG = function (i, label) {
  const s = window.PROOF_SHAPES[i];
  const shadow = s.color === "#111111" ? "#FEF852" : "#111111";
  return '<svg viewBox="-4 -4 112 112" role="img" aria-label="' + (label || s.name) + '">' +
    '<path d="' + s.d + '" transform="translate(6 6)" fill="' + shadow + '" fill-rule="evenodd" stroke="#111111" stroke-width="4" stroke-linejoin="round"/>' +
    '<path d="' + s.d + '" fill="' + s.color + '" fill-rule="evenodd" stroke="#111111" stroke-width="4" stroke-linejoin="round"/></svg>';
};
