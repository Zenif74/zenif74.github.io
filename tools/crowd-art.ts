/** The people, penguins, banners and signs of the places, as one SVG. `tools/art.ts` turns it into the sheet the game loads. */
export const CELL = { w: 128, h: 192 } as const;
export const SHEET = 1024;

type P = readonly [number, number];
interface Look { skin: string; hair: string; cut: 'short' | 'long' | 'pony' | 'bun' | 'afro' | 'cap' | 'straw' | 'beanie' | 'crown'; top: string; trim: string; legs: string; long?: boolean; print?: boolean }
/** Hands and elbows left and right, how far the knees bend, and how high the whole figure is off its feet. */
interface Pose { l: readonly [P, P]; r: readonly [P, P]; knee: number; lean: number }

const limb = (pts: readonly P[], w: number, c: string): string => `<polyline points="${pts.map((p) => p.join()).join(' ')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const dark = (c: string, k = 0.78): string => `#${[1, 3, 5].map((i) => Math.round(parseInt(c.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('')}`;
const text = (t: string, x: number, y: number, size: number, fill: string, more = ''): string => `<text x="${x}" y="${y}" font-family="Bombora" font-size="${size}" fill="${fill}" text-anchor="middle" ${more}>${t}</text>`;

const UP: readonly [Pose, Pose] = [
  { l: [[36, 62], [22, 24]], r: [[92, 62], [106, 24]], knee: 0, lean: 0 },
  { l: [[32, 72], [40, 36]], r: [[96, 72], [88, 36]], knee: 7, lean: 3 },
];
const WAVE: readonly [Pose, Pose] = [
  { l: [[38, 100], [46, 116]], r: [[96, 64], [112, 30]], knee: 0, lean: 2 },
  { l: [[38, 100], [46, 116]], r: [[92, 60], [84, 22]], knee: 3, lean: -2 },
];
const HOLD: readonly [Pose, Pose] = [
  { l: [[38, 62], [40, 36]], r: [[90, 62], [88, 36]], knee: 0, lean: 0 },
  { l: [[36, 68], [40, 44]], r: [[92, 68], [88, 44]], knee: 6, lean: 0 },
];

function hair(k: Look, x: number, y: number): [string, string] {
  const h = k.hair, cap = `<path d="M${x - 18} ${y + 1}a18 19 0 0 1 36 0q-6-9-18-9t-18 9z" fill="${h}"/>`;
  switch (k.cut) {
    case 'long': return [`<path d="M${x - 19} ${y}a19 20 0 0 1 38 0l3 32q-9 6-14-2h-16q-7 8-14 2z" fill="${h}"/>`, cap];
    case 'pony': return [`<path d="M${x + 8} ${y - 14}q26-2 20 30q-6 6-9-2q2-14-14-18z" fill="${h}"/>`, cap];
    case 'bun': return [`<circle cx="${x}" cy="${y - 23}" r="10" fill="${h}"/>`, cap];
    case 'afro': return [`<circle cx="${x}" cy="${y - 6}" r="27" fill="${h}"/>`, `<path d="M${x - 17} ${y - 2}q17-14 34 0q0-18-17-18t-17 18z" fill="${h}"/>`];
    case 'cap': return ['', `<path d="M${x - 18} ${y - 3}a18 18 0 0 1 36 0l14 1q2 5-4 5h-46z" fill="${h}"/>`];
    case 'straw': return ['', `<ellipse cx="${x}" cy="${y - 9}" rx="31" ry="7" fill="#f4cf7a"/><path d="M${x - 15} ${y - 11}q2-20 15-20t15 20z" fill="#f4cf7a"/><path d="M${x - 15} ${y - 13}h30v5h-30z" fill="${h}"/>`];
    case 'beanie': return ['', `<path d="M${x - 19} ${y - 3}a19 20 0 0 1 38 0z" fill="${h}"/><rect x="${x - 20}" y="${y - 7}" width="40" height="8" rx="4" fill="#fff"/><circle cx="${x}" cy="${y - 24}" r="6" fill="#fff"/>`];
    case 'crown': return [`<path d="M${x - 19} ${y}a19 20 0 0 1 38 0l2 34q-8 5-12-2h-18q-6 7-12 2z" fill="${h}"/>`, `${cap}${[-15, -5, 5, 15].map((d, i) => `<circle cx="${x + d}" cy="${y - 12 - (Math.abs(d) < 10 ? 4 : 0)}" r="6" fill="${['#ff4f7b', '#ffd23e', '#ff8ac0', '#fff'][i]}"/>`).join('')}`];
    default: return ['', cap];
  }
}

function person(k: Look, pose: Pose, front = '', behind = ''): string {
  const s = k.skin, hx = 64 + pose.lean, hy = 50 + pose.knee * 0.6, hip = 118 + pose.knee, [b, f] = hair(k, hx, hy), sh = 76 + pose.knee * 0.6;
  const leg = (d: number): string => limb([[64 + d * 9, hip], [64 + d * (12 + pose.knee), 148 + pose.knee * 0.5], [64 + d * 13, 184]], 15, k.long ? k.legs : s);
  const arm = (a: readonly [P, P], x: number, c: string): string => limb([[x, sh + 5], a[0], a[1]], 12, c) + (k.long || k.print ? limb([[x, sh + 5], a[0]], 14, c === s ? k.top : dark(k.top)) : '') + `<circle cx="${a[1][0]}" cy="${a[1][1]}" r="8" fill="${c}"/>`;
  return `${behind}${b}${leg(-1)}${leg(1)}
<path d="M42 ${hip - 6}h44l3 ${k.long ? 40 : 18}q-12 4-22 0l-3-9l-3 9q-10 4-22 0z" fill="${k.legs}"/>
<rect x="58" y="${sh - 14}" width="13" height="18" fill="${dark(s, 0.85)}"/>
<path d="M44 ${sh}q20-9 40 0l3 26l-2 ${hip - sh - 22}q-21 6-42 0l-2-${hip - sh - 22}z" fill="${k.top}"/>
<path d="M70 ${sh - 4}q8 0 14 4l3 26l-2 ${hip - sh - 22}q-6 2-12 3z" fill="${dark(k.top)}" opacity=".6"/>
<path d="M43 ${hip - 6}q21 5 42 0" stroke="${k.trim}" stroke-width="6" fill="none"/>
${k.print ? [[52, 88], [66, 96], [77, 86], [56, 106], [74, 108]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.5" fill="${k.trim}"/>`).join('') : ''}
${arm(pose.l, 46, s)}${arm(pose.r, 82, dark(s, 0.92))}
<circle cx="${hx}" cy="${hy}" r="17" fill="${s}"/>${f}
<path d="M${hx - 7} ${hy + 6}q7 9 14 0z" fill="#fff"/><circle cx="${hx - 6}" cy="${hy}" r="2.4" fill="#20102e"/><circle cx="${hx + 7}" cy="${hy}" r="2.4" fill="#20102e"/>${front}`;
}

const two = (f: 0 | 1, a: Pose, b: Pose): Pose => (f ? b : a);
const SKIN = ['#f2c39b', '#c98a5c', '#8a5535', '#5d3a26', '#e0a878'] as const;
const sign = (t: string, bg: string, y: number, fg = '#2b1055'): string => `<rect x="14" y="${y}" width="100" height="42" rx="7" fill="#fff" transform="rotate(-3 64 ${y + 20})"/><rect x="19" y="${y + 5}" width="90" height="32" rx="4" fill="${bg}" transform="rotate(-3 64 ${y + 20})"/>${text(t, 64, y + 32, 33, fg, `transform="rotate(-3 64 ${y + 20})"`)}`;

const penguin = (f: number, scarf: string): string => {
  const y = f ? 6 : 0, w = f ? -22 : 12;
  return `<g transform="translate(0 ${y})"><ellipse cx="50" cy="184" rx="15" ry="6" fill="#ffa51f"/><ellipse cx="78" cy="184" rx="15" ry="6" fill="#ffa51f"/>
<g fill="#1c2340"><rect x="12" y="98" width="20" height="58" rx="10" transform="rotate(${-w} 30 104)"/><rect x="96" y="98" width="20" height="58" rx="10" transform="rotate(${w} 98 104)"/>
<path d="M64 38c26 0 34 22 34 46c10 20 12 50 6 74q-8 26-40 26t-40-26c-6-24-4-54 6-74c0-24 8-46 34-46z"/></g>
<path d="M64 96c20 0 30 20 30 46q-2 36-30 36t-30-36c0-26 10-46 30-46z" fill="#fff"/><circle cx="50" cy="70" r="13" fill="#fff"/><circle cx="78" cy="70" r="13" fill="#fff"/>
<circle cx="53" cy="70" r="5" fill="#111"/><circle cx="75" cy="70" r="5" fill="#111"/><path d="M53 80h22l-11 ${f ? 20 : 13}z" fill="#ffa51f"/>
${scarf ? `<path d="M30 98q34 16 68 0l2 14q-36 16-72 0z" fill="${scarf}"/><path d="M84 106l18 38l-15 5l-16-38z" fill="${scarf}"/>` : ''}</g>`;
};
const seal = (f: number): string => `<path d="M20 184q-10-58 20-92q-4-52 26-54t30 50q22 40 14 96z" fill="#8295b4"/><path d="M42 184q-6-50 24-62q30 14 24 62z" fill="#c3d0e4"/>
<circle cx="54" cy="66" r="5" fill="#111"/><circle cx="80" cy="66" r="5" fill="#111"/><ellipse cx="67" cy="80" rx="14" ry="10" fill="#dfe8f4"/><circle cx="67" cy="75" r="5" fill="#222"/>
<path d="M96 120q${f ? '34 -10 24 -52' : '30 10 26 44'}q-24 4-34 20z" fill="#6b7ea0"/><path d="M34 120q${f ? '-34 -10 -24 -52' : '-26 10 -22 44'}q22 4 32 20z" fill="#6b7ea0"/>
<circle cx="66" cy="${f ? 12 : 22}" r="16" fill="#ff4f7b"/><path d="M52 ${f ? 7 : 17}q14 10 28 0M66 ${f ? -4 : 6}q-8 16 0 32" stroke="#fff" stroke-width="4" fill="none"/>`;

/** Two frames each, drawn side by side. The order is the order in `src/render/crowd.ts`. */
const FANS: readonly ((f: 0 | 1) => string)[] = [
  (f) => person({ skin: SKIN[1], hair: '#3a2015', cut: 'pony', top: '#ff4f7b', trim: '#ffd23e', legs: '#2b1055' }, UP[f]),
  (f) => person({ skin: SKIN[0], hair: '#12a8a0', cut: 'cap', top: '#ffc21f', trim: '#ff4f7b', legs: '#12a8a0' }, WAVE[f]),
  (f) => person({ skin: SKIN[3], hair: '#1c1210', cut: 'afro', top: '#ff8a1f', trim: '#fff', legs: '#3a6cf0' }, HOLD[f], sign('10', '#ffd23e', f ? 4 : -4)),
  (f) => person({ skin: SKIN[4], hair: '#e8b04a', cut: 'long', top: '#17c3c9', trim: '#fff', legs: '#17c3c9' }, two(f, { l: [[40, 58], [58, 26]], r: [[88, 58], [70, 26]], knee: 0, lean: 0 }, { l: [[34, 58], [34, 28]], r: [[94, 58], [94, 28]], knee: 5, lean: 0 })),
  (f) => person({ skin: SKIN[2], hair: '#ff4f7b', cut: 'straw', top: '#7a3ff2', trim: '#ffd23e', legs: '#fff4df', print: true }, HOLD[f], `<rect x="34" y="${f ? 22 : 14}" width="60" height="34" rx="6" fill="#151226"/><circle cx="46" cy="${f ? 32 : 24}" r="5" fill="#7fd6ff"/>`),
  (f) => `<g transform="translate(17 -18) scale(.72)">${person({ skin: SKIN[0], hair: '#b5532a', cut: 'short', top: '#46d17a', trim: '#fff', legs: '#ff4f7b' }, UP[f])}</g><g transform="translate(0 26) scale(1 .86)">${person({ skin: SKIN[0], hair: '#7a3a1e', cut: 'short', top: '#3a6cf0', trim: '#fff', legs: '#2b1055' }, { l: [[36, 92], [48, 70]], r: [[92, 92], [80, 70]], knee: f * 6, lean: 0 })}</g>`,
  (f) => person({ skin: SKIN[2], hair: '#24130d', cut: 'bun', top: '#fff4df', trim: '#ff4f7b', legs: '#ff4f7b' }, WAVE[f], `<g transform="translate(${f ? 84 : 110} ${f ? 24 : 32}) rotate(${f ? -8 : 14})"><rect x="-13" y="-8" width="26" height="28" rx="8" fill="#ffd23e"/><rect x="-5" y="-26" width="11" height="26" rx="5" fill="#ffd23e"/></g>`),
  (f) => person({ skin: SKIN[4], hair: '#20140e', cut: 'short', top: '#b6f23c', trim: '#2b1055', legs: '#ff8a1f' }, UP[f], `<ellipse cx="64" cy="${116 + f * 6}" rx="40" ry="14" fill="none" stroke="#ff7fb2" stroke-width="15"/><path d="M28 ${108 + f * 6}q36 22 72 0" fill="none" stroke="#fff" stroke-width="15" stroke-dasharray="11 15"/>`),
  (f) => person({ skin: SKIN[1], hair: '#e02a2a', cut: 'cap', top: '#e8262c', trim: '#fff', legs: '#e8262c' }, WAVE[f], `<path d="M61 84h7v7h7v7h-7v7h-7v-7h-7v-7h7z" fill="#fff"/><rect x="20" y="104" width="20" height="58" rx="10" fill="#ff3b30"/><rect x="20" y="124" width="20" height="8" fill="#fff"/>`),
  (f) => person({ skin: SKIN[3], hair: '#17c3c9', cut: 'short', top: '#1d1740', trim: '#17c3c9', legs: '#1d1740', long: true }, two(f, { l: [[38, 92], [56, 72]], r: [[96, 62], [108, 26]], knee: 0, lean: 0 }, { l: [[38, 92], [56, 74]], r: [[98, 74], [92, 42]], knee: 6, lean: 4 }), `<path d="M${46 + f * 4} 50a18 19 0 0 1 36 0" fill="none" stroke="#ff4f7b" stroke-width="6"/><circle cx="${46 + f * 4}" cy="54" r="7" fill="#ff4f7b"/><circle cx="${82 + f * 4}" cy="54" r="7" fill="#ff4f7b"/>`),
  (f) => person({ skin: SKIN[2], hair: '#ff3fd0', cut: 'bun', top: '#22f0e0', trim: '#fff36b', legs: '#ff3fd0' }, UP[f], `${limb([[UP[f].l[1][0] - 8, UP[f].l[1][1] + 6], [UP[f].l[1][0] + 4, UP[f].l[1][1] - 20]], 8, '#fff36b')}${limb([[UP[f].r[1][0] + 8, UP[f].r[1][1] + 6], [UP[f].r[1][0] - 4, UP[f].r[1][1] - 20]], 8, '#6bff9e')}`),
  (f) => person({ skin: SKIN[2], hair: '#1b100c', cut: 'crown', top: '#ff8a1f', trim: '#ff4f7b', legs: '#2fae5a', print: true }, two(f, { l: [[34, 80], [16, 62]], r: [[94, 74], [110, 52]], knee: 2, lean: -3 }, { l: [[34, 74], [18, 48]], r: [[94, 82], [112, 70]], knee: 6, lean: 4 }), [0, 1, 2, 3, 4].map((i) => `<circle cx="${50 + i * 7}" cy="${82 + [0, 6, 8, 6, 0][i]!}" r="5" fill="${i % 2 ? '#fff' : '#ff4f7b'}"/>`).join('')),
  (f) => person({ skin: SKIN[0], hair: '#ff4f7b', cut: 'beanie', top: '#ffb21e', trim: '#fff', legs: '#28408a', long: true }, UP[f], `<path d="M46 ${70 + f * 4}h36v11h-36z" fill="#17c3c9"/><path d="M72 ${74 + f * 4}l12 32l-11 4l-10-32z" fill="#17c3c9"/>`),
  (f) => penguin(f, ''), (f) => penguin(1 - f, '#ff4f7b'), (f) => seal(f),
];

const banner = (x: number, y: number, bg: string, bg2: string, t: string, fg: string): string => `<g transform="translate(${x} ${y})"><rect x="3" y="3" width="506" height="58" rx="8" fill="#fff"/><rect x="8" y="8" width="496" height="48" rx="5" fill="${bg}"/>${Array.from({ length: 9 }, (_, i) => `<path d="M${10 + i * 62} 56l24-48h22l-24 48z" fill="${bg2}" opacity=".5"/>`).join('')}${text(t, 256, 49, 45, fg, `stroke="#2b1055" stroke-width="7" paint-order="stroke" stroke-linejoin="round"`)}</g>`;
const tube = (d: string, c: string, w = 7): string => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#fff" stroke-width="${w * 0.35}" stroke-linecap="round" stroke-linejoin="round"/>`;
const burst = (a: string, b: string): string => Array.from({ length: 16 }, (_, i) => { const t = (i / 16) * Math.PI * 2, r = i % 2 ? 56 : 44, c = i % 2 ? a : b; return `${limb([[64 + Math.cos(t) * 16, 64 + Math.sin(t) * 16], [64 + Math.cos(t) * r, 64 + Math.sin(t) * r]], i % 2 ? 5 : 7, c)}<circle cx="${64 + Math.cos(t) * r}" cy="${64 + Math.sin(t) * r}" r="6" fill="#fff"/>`; }).join('');
const at = (x: number, y: number, s: string): string => `<g transform="translate(${x} ${y})">${s}</g>`;

/** The whole sheet. Places of the parts are repeated in `src/render/crowd.ts`. */
export function crowdSheet(font: string): string {
  const cells = FANS.flatMap((fan, i) => ([0, 1] as const).map((f) => {
    const n = i * 2 + f, x = (n % 8) * CELL.w, y = Math.floor(n / 8) * CELL.h;
    return `<svg x="${x}" y="${y}" width="${CELL.w}" height="${CELL.h}" viewBox="0 -8 128 200">${fan(f)}</svg>`;
  }));
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${SHEET}" height="${SHEET}" viewBox="0 0 ${SHEET} ${SHEET}" style="display:block"><style>@font-face{font-family:Bombora;src:url(data:font/woff;base64,${font})}</style>
${cells.join('\n')}
${banner(0, 768, '#ff4f7b', '#ff8a1f', 'Bombora surf jam', '#fff')}${banner(512, 768, '#12b5bd', '#7a3ff2', 'Go big! Go big!', '#ffd23e')}
${banner(0, 832, '#7a3ff2', '#ff4f7b', 'Get barreled!', '#fff')}
<g transform="translate(512 832)"><rect x="4" y="4" width="504" height="56" rx="14" fill="#160a33"/><rect x="9" y="9" width="494" height="46" rx="10" fill="none" stroke="#22f0e0" stroke-width="4"/>${text('Open all night', 256, 47, 42, '#ff5fc4')}</g>
${at(0, 896, tube('M50 116V74M66 116V76M40 60q0-22 22-22q20 0 22-16q0-12-12-12q-10 0-12 9l-8 4M40 60q0 18 22 18q34 0 40-34q-16 2-26 14', '#ff5fc4'))}
${at(128, 896, tube('M58 118q10-40 4-68M62 50q-26-22-46-2M62 50q-34-2-38 24M62 50q26-24 48-4M62 50q34-2 40 24M62 50q0-24 22-36', '#4dff9d'))}
${at(256, 896, burst('#ff5fc4', '#ffd23e'))}${at(384, 896, burst('#22f0e0', '#b98bff'))}
${at(512, 896, `<path d="M64 124L30 62M64 124L64 50M64 124L98 62" stroke="#fff" stroke-width="2.5"/><ellipse cx="28" cy="42" rx="23" ry="28" fill="#ff4f7b"/><ellipse cx="100" cy="42" rx="23" ry="28" fill="#17c3c9"/><ellipse cx="64" cy="32" rx="25" ry="30" fill="#ffc21f"/><ellipse cx="56" cy="22" rx="6" ry="9" fill="#fff" opacity=".7"/>`)}
${at(640, 896, `<ellipse cx="62" cy="106" rx="56" ry="20" fill="#ff7fb2"/><ellipse cx="62" cy="98" rx="38" ry="11" fill="#d9477f"/><path d="M98 98q20-20 4-44q-14-20 4-32" fill="none" stroke="#ff7fb2" stroke-width="17" stroke-linecap="round"/><path d="M108 14l14 12l-10 8z" fill="#2b1055"/><circle cx="103" cy="20" r="3.5" fill="#fff"/><path d="M10 96q-12-24 4-34q10 18 22 26z" fill="#ff9cc6"/>`)}
${at(768, 896, `<path d="M4 74q24-26 56-10q36-24 64-2q-34-6-58 18q-26-16-62-6z" fill="#fff"/><path d="M4 74q14-10 28-12l-6 9zM124 62q-14-10-28-10l8 9z" fill="#4a5570"/><path d="M58 66l10 14l6-6z" fill="#ffa51f"/>`)}
${at(896, 896, `<path d="M8 36q30 0 56 38q28-38 56-38q-30 14-48 52h-14q-20-38-50-52z" fill="#fff"/><path d="M8 36q14 0 26 8l-8 6zM120 36q-14 0-26 8l8 6z" fill="#4a5570"/>`)}
</svg>`;
}
