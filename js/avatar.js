// View: assembles the avatar from layers
import { ORDER, byId } from "./data.js";
import { G, VIEWS } from "./garments.js";

export function avatarSVG(st, w, enterSlot) {
  const sk = st.skin,
    hair = "#1B0F0B",
    it = st.items || {};
  let s = `<svg viewBox="0 0 120 400" width="${w}" height="${Math.round((w * 10) / 3)}" role="img" aria-label="Your avatar">`;
  s += `<path d="M44 30Q44 8 60 8Q76 8 76 30L78 64L42 64Z" fill="${hair}"/>`; // back hair
  s += `<path d="M41 80L32 130L30 176M79 80L88 130L90 176" stroke="${sk}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
  s += `<circle cx="30" cy="178" r="4.5" fill="${sk}"/><circle cx="90" cy="178" r="4.5" fill="${sk}"/>`;
  s += `<rect x="54" y="46" width="12" height="28" fill="${sk}"/>`;
  s += `<path d="M42 78Q60 72 78 78L74 128Q80 146 78 160L42 160Q40 146 46 128Z" fill="${sk}"/>`; // bare torso
  s += `<path d="M42 156L60 156L58 262L55 374L45 374L42 262ZM60 156L78 156L78 262L75 374L65 374L62 262Z" fill="${sk}"/>`; // bare legs
  s += `<ellipse cx="50" cy="381" rx="8" ry="5" fill="${sk}"/><ellipse cx="70" cy="381" rx="8" ry="5" fill="${sk}"/>`;
  s += `<ellipse cx="60" cy="34" rx="13" ry="16" fill="${sk}"/><path d="M47 30Q50 14 60 14Q70 14 73 30Q64 22 47 30Z" fill="${hair}"/>`;
  for (const slot of ORDER) {
    const p = it[slot] && byId(it[slot]);
    if (p && G[p.shape])
      s += `<g class="${enterSlot === slot ? "enter enter-" + slot : ""}">${G[p.shape](p.color)}</g>`;
  }
  const bp = it.bottom && byId(it.bottom),
    sp = it.shoes && byId(it.shoes);
  if (bp && sp && bp.shape === "wide" && sp.shape === "boots")
    // trousers hang over the boots
    s += `<clipPath id="legclip"><rect x="0" y="215" width="120" height="185"/></clipPath><g clip-path="url(#legclip)">${G.wide(bp.color)}</g>`;
  return s + "</svg>";
}
export const previewSVG = (p) =>
  `<svg class="prev" viewBox="${p.shape === "boots" ? "30 286 60 112" : VIEWS[p.slot]}" aria-hidden="true">${G[p.shape](p.color)}</svg>`;
