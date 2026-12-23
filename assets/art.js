/* Original SVG artwork, referenced by name from the data files. */
window.Art = {
  orbit: `<svg viewBox="0 0 160 104"><circle cx="80" cy="52" r="16" fill="#f4ad2a"/><circle cx="80" cy="52" r="36" fill="none" stroke="#3f6fe0" stroke-width="2" stroke-dasharray="5 6"/><g class="anim a-spin" style="transform-origin:80px 52px"><circle cx="116" cy="52" r="8" fill="#c9432f"/><circle cx="44" cy="52" r="5" fill="#2fc48d"/></g></svg>`,
  bars: `<svg viewBox="0 0 160 104"><rect class="anim a-grow" x="34" y="52" width="24" height="36" rx="5" fill="#3f6fe0"/><rect class="anim a-grow d1" x="68" y="20" width="24" height="68" rx="5" fill="#2fc48d"/><rect class="anim a-grow d2" x="102" y="38" width="24" height="50" rx="5" fill="#f4ad2a"/><path d="M24 90h112" stroke="#1c2541" stroke-width="3" stroke-linecap="round"/></svg>`,
  tiles: `<svg viewBox="0 0 160 104"><rect class="anim a-hop" x="30" y="42" width="30" height="30" rx="8" fill="#c9432f"/><circle class="anim a-hop d1" cx="80" cy="57" r="16" fill="#3f6fe0"/><path class="anim a-hop d2" d="M115 40l18 32h-36z" fill="#2fc48d"/><path d="M28 84h106" stroke="#1c2541" stroke-width="3" stroke-linecap="round" opacity=".3"/></svg>`,
};
window.Shapes = {
  circle: `<svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="30" fill="#3f6fe0"/></svg>`,
  triangle: `<svg viewBox="0 0 80 80" aria-hidden="true"><path d="M40 10l32 58H8z" fill="#2fc48d" stroke="#2fc48d" stroke-width="4" stroke-linejoin="round"/></svg>`,
  square: `<svg viewBox="0 0 80 80" aria-hidden="true"><rect x="13" y="13" width="54" height="54" rx="6" fill="#f4ad2a"/></svg>`,
  pentagon: `<svg viewBox="0 0 80 80" aria-hidden="true"><path d="M40 8l33 24-13 39H20L7 32z" fill="#c9432f" stroke="#c9432f" stroke-width="3" stroke-linejoin="round"/></svg>`,
};
