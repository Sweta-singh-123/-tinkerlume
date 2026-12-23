/* Our own icon set. Data files can keep writing emoji: each known one is swapped for a drawing.
   Add an icon by adding one line below (48 x 48, classes: v = main colour, g = glow, a = aqua, w = white). */
(function () {
  const P = (d, c = "w") => `<path class="${c}" d="${d}"/>`;
  const C = (x, y, r, c = "w") => `<circle class="${c}" cx="${x}" cy="${y}" r="${r}"/>`;
  const R = (x, y, w, h, c = "w", r = 3) => `<rect class="${c}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/>`;
  const L = (d) => `<path class="l" d="${d}"/>`;
  const eyes = (x1, x2, y) => C(x1, y, 2.2, "i") + C(x2, y, 2.2, "i");
  const clock = (slice) => C(24, 27, 17) + R(20, 3, 8, 6, "g", 2) + P(slice, "v") + C(24, 27, 2.5, "i");
  const icons = {
    "💻": R(8, 9, 32, 24, "v") + R(12, 13, 24, 16) + L("M19 18l-4 3 4 3M29 18l4 3-4 3") + P("M4 36h40l-3 5H7z", "g"),
    "⌨": R(5, 14, 38, 22, "v") + L("M11 21h3M19 21h3M27 21h3M35 21h2M14 29h20"),
    "🧱": R(5, 26, 18, 13, "v") + R(25, 26, 18, 13, "a") + R(15, 11, 18, 13, "g"),
    "🐞": L("M14 14l-6-5M34 14l6-5M9 27H3M45 27h-6M11 36l-6 5M37 36l6 5") + C(24, 29, 15, "v") + P("M14 18q10-12 20 0z", "g") + L("M24 18v26") + C(17, 28, 2.5) + C(31, 34, 2.5),
    "📐": P("M7 41V7l34 34z", "g") + P("M14 34V24l10 10z") + L("M7 16h5M7 25h5"),
    "➗": C(24, 24, 20, "v") + R(12, 21, 24, 6, "w", 3) + C(24, 13, 3.5, "g") + C(24, 35, 3.5, "g"),
    "📈": R(6, 6, 36, 36, "w", 6) + L("M11 34l9-10 7 6 11-15") + C(38, 15, 4, "g"),
    "🔺": P("M24 5l20 36H4z", "a") + P("M24 19l9 16H15z", "g"),
    "🎒": L("M17 13V9q7-7 14 0v4") + R(9, 12, 30, 32, "v", 12) + R(15, 27, 18, 12, "g", 4) + L("M15 20h18"),
    "🚀": P("M14 30L6 40l12-3zM34 30l8 10-12-3z", "v") + P("M24 3q13 11 9 32H15Q11 14 24 3z") + C(24, 18, 5, "a") + P("M19 38h10l-5 9z", "g"),
    "🧠": P("M23 9q-9-5-12 4-9 3-5 12-4 10 8 11 3 8 9 3zM25 9q9-5 12 4 9 3 5 12 4 10-8 11-3 8-9 3z", "v") + L("M15 20q6 0 5 7M33 20q-6 0-5 7"),
    "🎈": L("M24 33q-6 6 1 13") + P("M24 4c10 0 15 7 15 14 0 8-8 16-15 16S9 26 9 18C9 11 14 4 24 4z", "v") + P("M24 34l-4 5h8z", "g") + L("M17 13q3-4 7-4"),
    "🤔": C(24, 24, 20, "g") + eyes(17, 31, 20) + L("M17 33h11M27 13l8-2"),
    "💡": P("M24 4a14 14 0 0 1 8 25v6H16v-6A14 14 0 0 1 24 4z", "g") + R(17, 37, 14, 7, "v") + L("M20 22l4 5 4-5"),
    "🐦": C(23, 27, 17, "a") + C(29, 20, 6) + C(30, 20, 2.5, "i") + P("M39 24l8 4-8 4z", "g") + P("M10 26q12-2 14 10-10 4-14-10z", "v"),
    "🦉": P("M9 6l8 6h14l8-6v24a15 15 0 0 1-30 0z", "v") + C(17, 22, 7) + C(31, 22, 7) + eyes(17, 31, 22) + P("M21 29h6l-3 6z", "g"),
    "🌱": L("M24 42V22") + P("M24 26Q8 28 8 12q16-2 16 14z", "g") + P("M24 22q0-14 16-13 1 15-16 13z", "a") + R(12, 40, 24, 5, "v"),
    "🌿": L("M24 44V10") + P("M24 18q-13 2-15-11 14-2 15 11zM24 28q13 2 15-11-14-2-15 11zM24 38q-13 2-15-11 14-2 15 11z", "g"),
    "🌳": R(20, 30, 8, 14, "v") + C(15, 24, 10, "a") + C(33, 24, 10, "a") + C(24, 15, 12, "g"),
    "🏔": P("M2 41L18 11l10 17 6-9 12 22z", "v") + P("M18 11l-6 11 5-2 3 3 4-2z"),
    "✨": P("M19 6q2 14 14 17-12 3-14 17-2-14-14-17 12-3 14-17z", "g") + P("M36 4q1 7 8 8-7 2-8 9-1-7-8-9 7-1 8-8z", "a"),
    "🗺": P("M5 11l12-5 14 5 12-5v31l-12 5-14-5-12 5z") + P("M17 6l14 5v31l-14-5z", "g") + L("M10 30q8-12 14-4t14-8"),
    "🐢": clock("M24 27V14a13 13 0 0 1 9 4z"),
    "🐇": clock("M24 27V14a13 13 0 0 1 13 13z"),
    "🦊": clock("M24 27V14a13 13 0 0 1 0 26z"),
    "🐆": clock("M24 27V14a13 13 0 1 1-13 13z"),
    "🌄": P("M12 33a12 12 0 0 1 24 0z", "g") + L("M24 9v6M9 18l5 5M39 18l-5 5") + P("M3 41q10-12 20-3 10-10 22 3z", "a"),
    "☀": L("M24 3v7M24 38v7M3 24h7M38 24h7M9 9l5 5M34 34l5 5M39 9l-5 5M14 34l-5 5") + C(24, 24, 10, "g"),
    "🌙": P("M30 5A20 20 0 1 0 43 32 17 17 0 0 1 30 5z", "v") + P("M37 9q1 5 6 6-5 1-6 6-1-5-6-6 5-1 6-6z", "g"),
    "🔀": R(4, 4, 40, 40, "g", 10) + L("M11 16h6l14 16h7M11 32h6l14-16h7M34 11l5 5-5 5M34 27l5 5-5 5"),
    "🔊": P("M6 18h8l11-9v30l-11-9H6z", "v") + L("M31 17q5 7 0 14M36 12q10 12 0 24"),
    "📘": R(9, 6, 30, 36, "a") + L("M16 6v36M22 15h11M22 22h11"),
    "🧩": P("M8 14h11a5.5 5.5 0 1 1 10 0h11v11a5.5 5.5 0 1 1 0 10v8H8z", "g"),
    "📊": R(7, 26, 9, 16, "v") + R(20, 10, 9, 32, "g") + R(33, 18, 9, 24, "a"),
    "⚡": P("M27 3L9 27h12l-3 18 21-26H26z", "g"),
    "🐟": P("M32 24l13-11v22z", "v") + P("M4 24q14-20 30 0-16 20-30 0z", "a") + C(12, 21, 2.5, "i"),
    "🐘": C(11, 20, 9, "a") + C(37, 20, 9, "a") + C(24, 21, 14, "v") + P("M20 29q0 17 12 14l-1-5q-5 2-4-9z", "v") + eyes(18, 30, 18),
    "🐙": L("M12 30q-8 6-4 12M20 34q-4 8 1 10M28 34q4 8-1 10M36 30q8 6 4 12") + P("M8 26a16 18 0 0 1 32 0q0 10-16 10T8 26z", "v") + C(17, 23, 4) + C(31, 23, 4) + eyes(17, 31, 23),
    "🐎": P("M10 44q-2-22 14-32l2-9 7 8q10 8 11 22-6 7-12-1-8 2-6 12z", "v") + P("M24 12Q8 18 10 36q2-14 14-17z", "g") + C(31, 18, 2.2, "i"),
  };
  const known = new RegExp(`(${Object.keys(icons).join("|")})\\uFE0F?`, "u");

  function swap(node) {
    if (node.nodeType === 3) {
      const m = node.nodeValue.match(known);
      if (!m || node.parentElement.closest("svg,script,style,textarea,title")) return;
      const rest = node.splitText(m.index);
      rest.nodeValue = rest.nodeValue.slice(m[0].length);
      const span = document.createElement("span");
      span.innerHTML = `<svg class="ic" viewBox="0 0 48 48" role="img" aria-label="${m[1]}">${icons[m[1]]}</svg>`;
      rest.parentNode.insertBefore(span.firstChild, rest);
      swap(rest);
    } else if (node.nodeType === 1 && !node.matches("svg,script,style")) [...node.childNodes].forEach(swap);
  }
  addEventListener("DOMContentLoaded", () => {
    swap(document.body);
    new MutationObserver((list) => list.forEach((r) => {
      if (r.type === "characterData") swap(r.target); else r.addedNodes.forEach(swap);
    })).observe(document.body, { childList: true, subtree: true, characterData: true });
  });
})();
