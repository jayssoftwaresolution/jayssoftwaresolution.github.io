// Original SVG artwork. One idea runs through all of it: software drawn as an
// architect's section through a working building. Colors come from CSS classes
// (a-line, a-fill, ...) in site.css, so every drawing works on light and dark.

const R = (x, y, w, h, c = 'a-line', extra = '') => `<rect class="${c}" x="${x}" y="${y}" width="${w}" height="${h}" ${extra}/>`;
const P = (d, c = 'a-line', extra = '') => `<path class="${c}" d="${d}" ${extra}/>`;
const C = (x, y, r, c = 'a-line') => `<circle class="${c}" cx="${x}" cy="${y}" r="${r}"/>`;
const range = (n) => Array.from({ length: n }, (_, i) => i);
// A standing figure; (x, y) is the point between the feet.
const person = (x, y, c = 'a-body') => `<g class="${c}"><circle cx="${x}" cy="${y - 39}" r="5.5"/><path d="M${x - 7} ${y - 13}V${y - 25}a7 7 0 0 1 14 0V${y - 13}H${x + 4}V${y}H${x - 4}V${y - 13}Z"/></g>`;
const drum = (x, y, w, h, c = 'a-panel') => P(`M${x} ${y}a${w / 2} 7 0 0 1 ${w} 0v${h}a${w / 2} 7 0 0 1 ${-w} 0Z`, c) + P(`M${x} ${y}a${w / 2} 7 0 0 0 ${w} 0M${x} ${y + h / 2}a${w / 2} 7 0 0 0 ${w} 0`);
const hatch = (x, y, w, h, step = 12) => range(Math.floor(w / step)).map((i) => P(`M${x + i * step} ${y + h}l${h} ${-h}`, 'a-faint')).join('');
const svg = (w, h, body, { cls = '', label = '' } = {}) =>
  `<svg class="art ${cls}" viewBox="0 0 ${w} ${h}" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'} focusable="false">${body}</svg>`;

// Brand mark: a J beside a stack of five floors that reads as two joined S's.
export const markPath = 'M12.5 5.5V26.5H5.5V20.5M27 5.5H17.5V10.75H27V16H17.5V21.25H27V26.5H17.5';
export const mark = () => `<svg class="mark" viewBox="0 0 32 32" aria-hidden="true" focusable="false"><path d="${markPath}" fill="none" stroke="currentColor" stroke-width="2.6"/></svg>`;

export function hero() {
  const L = 132, W = 428, X = L + W;
  const floor = (y) => R(L, y, W, 7, 'a-slab');
  const label = (y, t) => `<text class="a-label" x="0" y="${y}">${t}</text>` + P(`M0 ${y + 10}H${L - 12}`, 'a-faint');
  const screen = (x, inner) => R(x, 104, 78, 60, 'a-panel') + P(`M${x} 115h78`) + inner;
  return svg(600, 640, [
    // roof: solar panels, mast
    range(4).map((i) => P(`M${L + 22 + i * 40} 68l12 -18h26l-12 18Z`, 'a-panel')).join(''),
    P('M520 68V14M508 26h24M512 36h16'), C(520, 12, 4, 'a-teal'),
    R(L, 68, W, 7, 'a-slab'),
    // shell
    R(L, 75, W, 385, 'a-room'),
    floor(198), floor(328), floor(460),
    R(L, 467, W, 83, 'a-base'),
    // service shaft
    R(444, 75, 44, 475, 'a-shaft'),
    P('M456 548V120', 'a-blue-line'), P('M476 120V548', 'a-teal-line'),
    P('M456 120H420M456 262H428M456 396H428M476 160H420M476 296H428M476 430H428', 'a-faint'),
    // stairs
    P('M498 198h10v-12h10v-12h10v-12h10v-12h10v-12h10M498 328h10v-13h10v-13h10v-13h10v-13h10v-13h10M498 460h10v-13h10v-13h10v-13h10v-13h10v-13h10'),
    person(531, 162), person(512, 447),
    // applications
    label(140, 'Portals'),
    screen(152, R(161, 124, 36, 6, 'a-ink') + R(161, 135, 60, 7) + R(161, 147, 26, 9, 'a-blue')),
    screen(246, P('M255 155h60') + R(259, 138, 8, 17, 'a-teal') + R(272, 130, 8, 25, 'a-teal') + R(285, 142, 8, 13, 'a-teal') + R(298, 124, 8, 31, 'a-blue')),
    screen(340, range(12).map((i) => R(350 + (i % 4) * 15, 122 + Math.floor(i / 4) * 13, 10, 8, i === 6 ? 'a-blue' : 'a-line')).join('')),
    P('M191 164v10M285 164v10M379 164v10'), person(222, 198), person(326, 198),
    // workflow: documents in, checks, a person signs off
    label(270, 'Workflow'),
    P('M148 296H424'), range(10).map((i) => C(160 + i * 28, 303, 4)).join(''), P('M156 309v19M412 309v19'),
    [152, 188].map((x) => R(x, 262, 24, 32, 'a-paper') + P(`M${x + 5} 271h14M${x + 5} 278h14M${x + 5} 285h8`, 'a-onpaper')).join(''),
    R(228, 238, 62, 58, 'a-panel'), P('M238 252h42M238 262h42'), C(246, 280, 5, 'a-blue'), C(262, 280, 5, 'a-teal'),
    R(308, 262, 24, 32, 'a-paper'), P('M313 277l5 6 9 -11', 'a-check'),
    person(362, 328), R(384, 262, 24, 32, 'a-teal'), P('M389 277l5 6 9 -11', 'a-check'),
    // data
    label(400, 'Data'),
    drum(154, 374, 52, 72), drum(218, 392, 52, 54), drum(282, 360, 52, 86),
    R(350, 372, 66, 88, 'a-panel'), range(4).map((i) => P(`M350 ${394 + i * 22}h66M376 ${383 + i * 22}h14`)).join(''),
    // ground and foundation
    P('M108 460H132M560 460H600', 'a-ground'), hatch(562, 463, 40, 14, 10),
    label(514, 'Cloud'),
    range(5).map((i) => R(152 + i * 56, 478, 44, 72, 'a-panel') + range(5).map((j) => P(`M${159 + i * 56} ${489 + j * 12}h22`) + C(189 + i * 56, 489 + j * 12, 2, (i + j) % 3 ? 'a-teal' : 'a-blue')).join('')).join(''),
    R(502, 486, 46, 64, 'a-panel'), C(525, 512, 14), P('M525 512l7 -8'),
    R(120, 550, 452, 14, 'a-slab'), range(5).map((i) => P(`M${150 + i * 94} 564v46h20v-46`, 'a-panel')).join(''),
    hatch(120, 612, 452, 14, 14),
    // requests and results travelling through the shaft: plays once, then rests
    '<g class="a-run"><circle class="a-blue packet p1" cx="456" cy="540" r="5"/><circle class="a-teal packet p2" cx="476" cy="126" r="5"/></g>',
    C(456, 120, 4, 'a-blue'), C(456, 262, 4, 'a-blue'), C(456, 396, 4, 'a-blue'), C(476, 160, 4, 'a-teal'), C(476, 296, 4, 'a-teal'), C(476, 430, 4, 'a-teal'),
  ].join(''), { cls: 'art--hero', label: 'Section drawing of a building that represents a software system. Portals are on the top floor, workflow with a person approving documents is below, data storage is on the ground floor, and cloud infrastructure is the foundation.' });
}

// Four states of one building being renovated while it stays open.
export function renovation(stage) {
  const labels = ['An old building being surveyed and measured.', 'The same building braced with scaffolding, which stands for automated tests.', 'Old blocks being swapped for new ones, one at a time, with the scaffold still up.', 'The finished building with the scaffold removed.'];
  const isNew = (r, c) => stage === 3 || (stage === 2 && (r > 2 || (r === 2 && c < 3)));
  const blocks = range(5).flatMap((r) => range(5).map((c) => {
    const x = 70 + c * 32, y = 50 + r * 27;
    if (r === 4 && c === 2) return R(x + 4, y + 2, 24, 25, 'a-door') ;
    if (stage === 2 && r === 2 && c === 3) return R(x + 1, y + 1, 30, 25, 'a-gap');
    return isNew(r, c) ? R(x + 1, y + 1, 30, 25, r % 2 ? 'a-new' : 'a-new2') + (r < 4 && c % 2 ? R(x + 10, y + 7, 12, 12, 'a-lit') : '')
      : R(x + 1, y + 1, 30, 25, 'a-old') + P(`M${x + 4} ${y + 23}l18 -18M${x + 13} ${y + 23}l15 -15`, 'a-faint');
  })).join('');
  const scaffold = P('M56 186V40M244 186V40M42 186V40M258 186V40', 'a-teal-line') + range(5).map((i) => P(`M42 ${52 + i * 30}h14M244 ${52 + i * 30}h14M42 ${82 + i * 26}l14 -30M244 ${82 + i * 26}l14 -30`, 'a-teal-line')).join('') + P('M42 40H258', 'a-teal-line');
  const extra = [
    P('M70 30H230M70 24v12M230 24v12M256 50V185M250 50h12M250 185h12', 'a-blue-line') + person(36, 186) + P('M44 162l14 -8', 'a-line'),
    scaffold,
    scaffold + P('M182 8V66M150 8H286M272 8V186', 'a-line') + R(167, 66, 30, 25, 'a-new'),
    person(150, 186) + person(34, 186) + person(262, 186),
  ][stage];
  return svg(300, 200, P('M10 186H290', 'a-ground') + blocks + R(64, 43, 172, 7, 'a-slab') + extra, { cls: 'art--stage', label: labels[stage] });
}

// Building elevations for the industries.
export const elevations = {
  government: () => svg(280, 170, P('M0 160H280', 'a-ground') + P('M70 62L140 28 210 62Z', 'a-panel') + R(62, 62, 156, 10, 'a-slab') + range(5).map((i) => R(74 + i * 31, 72, 10, 70, 'a-panel')).join('') + R(128, 100, 22, 42, 'a-blue') + R(56, 142, 168, 9, 'a-panel') + R(46, 151, 188, 9, 'a-panel') + P('M140 28V6') + P('M140 6h22v11h-22', 'a-teal') + person(28, 160) + person(252, 160)),
  energy: () => svg(280, 170, P('M0 160H280', 'a-ground') + P('M52 160L72 20 92 160M44 48H100M38 74H106M58 118L86 118M61 98L89 140M84 98L55 140M66 62L78 48M66 74L80 98') + P('M100 48Q170 84 280 52M106 74Q176 108 280 78M44 48Q20 58 0 54M38 74Q18 84 0 80', 'a-blue-line') + R(136, 112, 60, 48, 'a-panel') + range(4).map((i) => P(`M${146 + i * 13} 120v32`)).join('') + P('M148 112v-14M166 112v-14M184 112v-14') + C(148, 95, 4, 'a-teal') + C(166, 95, 4, 'a-teal') + C(184, 95, 4, 'a-teal') + R(214, 124, 40, 36, 'a-slab')),
  business: () => svg(280, 170, P('M0 160H280', 'a-ground') + R(60, 36, 160, 124, 'a-panel') + R(60, 30, 160, 8, 'a-slab') + range(8).map((i) => P(`M${56 + i * 21} 78h21v14a10.5 9 0 0 1 -21 0Z`, i % 2 ? 'a-paper' : 'a-blue')).join('') + R(74, 108, 82, 40) + R(170, 106, 34, 54, 'a-teal') + C(198, 134, 2, 'a-paper') + R(84, 48, 40, 18) + R(156, 48, 40, 18) + P('M84 136h26M118 136h26') + person(34, 160) + person(246, 160)),
  professional: () => svg(280, 170, P('M0 160H280', 'a-ground') + R(96, 14, 92, 146, 'a-panel') + R(90, 8, 104, 7, 'a-slab') + range(20).map((i) => R(106 + (i % 4) * 20, 26 + Math.floor(i / 4) * 21, 12, 12, [5, 10, 11, 16].includes(i) ? 'a-blue' : 'a-line')).join('') + R(130, 134, 24, 26, 'a-teal') + R(188, 72, 52, 88, 'a-panel') + range(6).map((i) => R(197 + (i % 2) * 20, 84 + Math.floor(i / 2) * 22, 12, 12)).join('') + person(62, 160) + person(258, 160)),
};

// One detail drawing per service. Used small on the homepage and large on the service page.
const d = (body) => svg(120, 90, body, { cls: 'art--detail' });
export const details = {
  'software-modernization': () => d(range(12).map((i) => { const r = Math.floor(i / 4), x = 12 + (i % 4) * 24, y = 12 + r * 22; if (i === 2) return R(x + 1, y + 1, 22, 20, 'a-gap'); return i > 4 ? R(x + 1, y + 1, 22, 20, r % 2 ? 'a-blue' : 'a-slab') : R(x + 1, y + 1, 22, 20, 'a-old') + P(`M${x + 4} ${y + 18}l14 -14`, 'a-faint'); }).join('') + P('M4 79H116', 'a-ground') + R(68, -4, 22, 16, 'a-teal')),
  'custom-software-development': () => d(R(10, 12, 100, 66, 'a-panel') + P('M10 28H110M44 28V50M44 60V78M74 28v14M74 54h36M74 54v-2') + P('M44 60a10 10 0 0 1 10 -10', 'a-blue-line') + R(18, 37, 18, 7, 'a-blue') + R(18, 50, 18, 5) + R(18, 61, 18, 5) + R(82, 36, 20, 10, 'a-teal') + R(84, 62, 18, 8) + C(18, 20, 2, 'a-blue') + C(25, 20, 2, 'a-blue')),
  'ai-automation': () => d(P('M6 62H114M14 70v8M106 70v8') + range(8).map((i) => C(14 + i * 13.2, 66, 3)).join('') + R(10, 36, 18, 25, 'a-paper') + P('M14 43h10M14 49h10M14 55h6', 'a-onpaper') + R(38, 26, 28, 35, 'a-panel') + P('M44 34h16M44 40h16') + C(48, 51, 3, 'a-blue') + C(57, 51, 3, 'a-teal') + `<g transform="translate(78 61) scale(.78)">${person(0, 0)}</g>` + R(92, 36, 18, 25, 'a-teal') + P('M96 48l4 5 7 -9', 'a-check')),
  'cloud-devops': () => d(R(8, 8, 104, 8, 'a-slab') + range(3).map((i) => R(16 + i * 32, 20, 24, 46, 'a-panel') + range(4).map((j) => P(`M${20 + i * 32} ${28 + j * 10}h10`) + C(35 + i * 32, 28 + j * 10, 1.8, j === i ? 'a-blue' : 'a-teal')).join('')).join('') + R(8, 66, 104, 6, 'a-slab') + P('M22 72v12h10v-12M55 72v12h10v-12M88 72v12h10v-12')),
  'web-accessibility': () => d(P('M4 78H116', 'a-ground') + R(66, 14, 44, 64, 'a-panel') + R(78, 26, 20, 34, 'a-blue') + C(94, 44, 1.6, 'a-paper') + P('M66 60H110') + P('M66 60L10 78H66Z', 'a-teal') + P('M66 42L12 60M14 78V60M39 69V51M66 60V42') ),
  'managed-support': () => d(C(38, 38, 24, 'a-panel') + P('M38 38L50 24', 'a-blue-line') + range(7).map((i) => { const a = Math.PI * (0.8 + i * 0.233); return P(`M${(38 + 19 * Math.cos(a)).toFixed(1)} ${(38 + 19 * Math.sin(a)).toFixed(1)}L${(38 + 22 * Math.cos(a)).toFixed(1)} ${(38 + 22 * Math.sin(a)).toFixed(1)}`); }).join('') + C(38, 38, 3, 'a-blue') + P('M38 62V76H116M62 38H84V76') + C(84, 56, 11, 'a-teal') + P('M84 45V67M73 56H95') + P('M96 38h20M84 38h12')),
  'vendor-transition': () => d(R(8, 8, 62, 74, 'a-panel') + P('M8 20H70') + range(6).map((i) => C(20 + (i % 3) * 19, 32 + Math.floor(i / 3) * 26, 2.4, 'a-ink') + (i === 4 ? '' : P(`M${20 + (i % 3) * 19} ${35 + Math.floor(i / 3) * 26}v13h4m-4 -4h3`, i % 2 ? 'a-blue-line' : 'a-teal-line'))).join('') + C(92, 34, 12, 'a-blue') + C(92, 34, 5, 'a-hole') + P('M92 46V78M92 68h9M92 76h12', 'a-blue-line')),
  'software-testing': () => d(P('M4 80H116', 'a-ground') + range(12).map((i) => R(54 + (i % 3) * 19, 17 + Math.floor(i / 3) * 15.6, 18, 14.6, i % 5 ? 'a-panel' : 'a-slab')).join('') + P('M14 10H58M30 10V58', 'a-blue-line') + P('M24 58h12l-6 14Z', 'a-blue') + P('M44 22V72M40 22h8M40 72h8', 'a-teal-line') + R(62, 7, 42, 9, 'a-teal') + R(78, 9, 10, 5, 'a-paper')),
};
