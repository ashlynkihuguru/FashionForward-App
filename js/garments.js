// View: SVG drawings for every garment, all in the avatar's 120 x 400 space
const O = 'stroke="#1A1210" stroke-width="1" stroke-linejoin="round"';
const arm = (yEnd) => {
  // points along the avatar's left arm, down to yEnd
  if (yEnd <= 130)
    return [
      [40, 83],
      [40 - (8 * (yEnd - 83)) / 47, yEnd],
    ];
  return [
    [40, 83],
    [32, 130],
    [32 - (2 * (yEnd - 130)) / 46, yEnd],
  ];
};
const sleeves = (c, w, yEnd) =>
  [0, 1]
    .map((i) => {
      const p = arm(yEnd).map(([x, y]) => `${i ? 120 - x : x} ${y}`);
      return `<path d="M${p.join("L")}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linejoin="round"/>`;
    })
    .join("");
const mir = (m, s) => (m ? `<g transform="translate(120 0) scale(-1 1)">${s}</g>` : s);
const pair = (f) => f(0) + f(1);
const SOFT = "rgba(255,255,255,.28)",
  SHADE = "rgba(0,0,0,.3)";

export const G = {
  // tops
  henley: (c) =>
    `<path d="M42 78Q60 72 78 78L77 154Q60 158 43 154Z" fill="${c}" ${O}/>` +
    `<circle cx="40" cy="82" r="6.2" fill="${c}"/><circle cx="80" cy="82" r="6.2" fill="${c}"/>` +
    sleeves(c, 9, 172) +
    `<path d="M52 74Q60 82 68 74" fill="none" stroke="${SHADE}" stroke-width="1.6"/><path d="M60 78V101" stroke="${SOFT}" stroke-width="1.4"/><circle cx="60" cy="85" r="1.2" fill="${SOFT}"/><circle cx="60" cy="92" r="1.2" fill="${SOFT}"/><circle cx="60" cy="99" r="1.2" fill="${SOFT}"/><path d="M30 170H34M86 170H90" stroke="${SHADE}" stroke-width="1.4"/>`,
  crop: (c) =>
    `<path d="M43 78Q60 72 77 78L75 118Q60 122 45 118Z" fill="${c}" ${O}/>` +
    sleeves(c, 9, 101) +
    `<path d="M52 74Q60 83 68 74" fill="none" stroke="${SOFT}" stroke-width="1.4"/>`,
  tee: (c) =>
    `<path d="M42 78Q60 72 78 78L77 150Q60 154 43 150Z" fill="${c}" ${O}/>` +
    `<circle cx="40" cy="82" r="6.2" fill="${c}"/><circle cx="80" cy="82" r="6.2" fill="${c}"/>` +
    sleeves(c, 9, 104) +
    `<path d="M51 74.5Q60 86 69 74.5" fill="none" stroke="${SHADE}" stroke-width="1.8"/>`,
  tank: (c) =>
    `<path d="M46 76L53 76Q60 92 67 76L74 76L77 146Q60 150 43 146Z" fill="${c}" ${O}/><path d="M44 140Q60 144 76 140" fill="none" stroke="${SHADE}" stroke-width="1"/>`,
  // bottoms
  wide: (c) =>
    `<path d="M43 150L77 150L89 372L62 372L60 205L58 372L31 372Z" fill="${c}" ${O}/><path d="M43 154H77" stroke="${SOFT}"/><path d="M49 165L44 365M71 165L76 365" stroke="rgba(255,255,255,.14)"/>`,
  skinny: (c) =>
    `<path d="M41 162L79 162L78 260L75 372L62 372L60 214L58 372L45 372L42 260Z" fill="${c}" ${O}/><path d="M41 166H79" stroke="${SOFT}"/><path d="M43 167Q50 180 56 168M77 167Q70 180 64 168" fill="none" stroke="${SOFT}"/><circle cx="60" cy="168" r="1.5" fill="#C9A24B"/><path d="M60 170V190" stroke="${SOFT}" stroke-dasharray="1.5 1.5"/>`,
  shorts: (c) =>
    `<path d="M43 150L77 150L80 216L62 218L60 192L58 218L40 216Z" fill="${c}" ${O}/><path d="M43 154H77" stroke="${SOFT}"/><path d="M42 210L58 212M62 212L78 210" stroke="${SHADE}"/>`,
  jorts: (c) =>
    `<path d="M42 150L78 150L83 290L63 292L60 200L57 292L37 290Z" fill="${c}" ${O}/><path d="M42 154H78" stroke="${SOFT}"/><path d="M37 289L57 291M63 291L83 289" stroke="#fff" stroke-width="1.3" stroke-dasharray="1.2 1.2"/><path d="M44 156Q50 170 56 157M76 156Q70 170 64 157" fill="none" stroke="rgba(255,255,255,.5)"/>`,
  // shoes
  heels: (c) =>
    pair((m) =>
      mir(
        m,
        `<path d="M42 381Q42 372 50 372Q58 372 58 381L56 389Q50 392 44 389Z" fill="${c}" ${O}/><rect x="48.8" y="390" width="2.6" height="8" fill="${c}"/><path d="M45 378Q50 375 55 378" fill="none" stroke="${SOFT}"/>`,
      ),
    ),
  sneakers: (c) =>
    pair((m) =>
      mir(
        m,
        `<path d="M39 378Q39 370 50 370Q61 370 61 378L62 389L38 389Z" fill="${c}" ${O}/><rect x="37" y="388" width="26" height="4.5" rx="2.2" fill="#DADADA" ${O}/><path d="M45 374H55M44 378H56" stroke="#9A9A9A"/><path d="M40 385Q50 381 60 385" fill="none" stroke="#BBB"/>`,
      ),
    ),
  boots: (c) =>
    pair((m) =>
      mir(
        m,
        `<path d="M42 290L59 290L58.5 377Q63 380 62 390L37 390Q37 382 43.5 378Z" fill="${c}" ${O}/><path d="M42 295H59" stroke="${SOFT}" stroke-width="1.4"/><path d="M50 300V372" stroke="rgba(255,255,255,.15)"/><rect x="38" y="389" width="24" height="3" fill="#1A1210"/>`,
      ),
    ),
  flats: (c) =>
    pair((m) =>
      mir(
        m,
        `<path d="M41 380Q42 375 50 375Q58 375 59 380L58 387Q50 390 42 387Z" fill="${c}" ${O}/><path d="M44 377Q50 373 56 377" fill="none" stroke="${SHADE}"/><circle cx="50" cy="380" r="1.6" fill="rgba(255,255,255,.4)"/>`,
      ),
    ),
  // bags
  tote: (c) =>
    `<path d="M84 170H112L110 226H86Z" fill="${c}" ${O}/><path d="M89 170Q98 142 107 170" fill="none" stroke="#1A1210" stroke-width="2"/><rect x="84.5" y="177" width="27" height="3" fill="rgba(0,0,0,.12)"/>`,
  mini: (c) =>
    `<path d="M77 80L87 158" stroke="#8D76C4" stroke-width="2" fill="none"/><rect x="79" y="156" width="19" height="14" rx="3" fill="${c}" ${O}/><path d="M79 160Q88.5 167 98 160" fill="none" stroke="${SHADE}"/><circle cx="88.5" cy="164" r="1.4" fill="#D4AF37"/>`,
  // eyewear
  oval: (c) =>
    `<ellipse cx="53" cy="33" rx="6.5" ry="4.6" fill="${c}"/><ellipse cx="67" cy="33" rx="6.5" ry="4.6" fill="${c}"/><path d="M59.5 32Q60 31 60.5 32M46.5 32L44 30M73.5 32L76 30" stroke="${c}" fill="none"/><ellipse cx="50.5" cy="31.5" rx="1.6" ry=".9" fill="#fff" opacity=".4"/>`,
  butterfly: (c) =>
    `<path d="M43 27Q52 29 58 31Q59 37 54 39Q47 40 44 34Z" fill="${c}"/><path d="M77 27Q68 29 62 31Q61 37 66 39Q73 40 76 34Z" fill="${c}"/><path d="M58 31Q60 30 62 31M43 27L41 26M77 27L79 26" stroke="${c}" fill="none" stroke-width="1.4"/><path d="M47 30Q50 30 53 31" stroke="#fff" opacity=".35" fill="none"/>`,
  // jewelry
  necklace: (c) =>
    `<path d="M50 68Q60 90 70 68" stroke="#555" stroke-opacity=".35" stroke-width="3.4" fill="none"/><path d="M50 68Q60 90 70 68" stroke="${c}" stroke-width="2" fill="none"/><circle cx="60" cy="85" r="3" fill="${c}" ${O}/><circle cx="59.2" cy="84" r="1" fill="#fff" opacity=".5"/>`,
  bracelet: (c) =>
    `<path d="M26 167.5H35" stroke="#555" stroke-opacity=".35" stroke-width="5.4" stroke-linecap="round"/><path d="M26 167.5H35" stroke="${c}" stroke-width="3.6" stroke-linecap="round"/><path d="M27 166.6H34" stroke="#fff" stroke-opacity=".45" stroke-width="1" stroke-linecap="round"/>`,
};
export const VIEWS = {
  top: "22 66 76 112",
  bottom: "24 146 72 236",
  shoes: "28 366 64 36",
  bag: "74 76 44 156",
  eyewear: "38 22 44 22",
  necklace: "44 62 32 40",
  bracelet: "20 158 22 22",
};
