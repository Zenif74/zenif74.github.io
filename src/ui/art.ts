/** The drawings of the menus, as SVG. All of them are ours and drawn for this game. */
const svg = (box: string, body: string): string => `<svg viewBox="${box}" aria-hidden="true" focusable="false">${body}</svg>`;
const icon = (body: string): string => svg('0 0 24 24', body);
const line = (d: string, w = 2.6): string => `<path d="${d}" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;

export const ICONS = {
  // A wave with a board on it, a stopwatch, a lifebuoy, a sun, two friends, sliders, a speaker, a pin, a way on, a way back, two sheets, a home.
  surf: icon(`<path d="M1 20c5 0 7-3 8-7s5-7 9-6c4 1 5 5 2 6-1-2-4-1-4 2 0 3 3 5 7 5z" fill="currentColor"/>${line('M4 8l7-4')}`),
  clock: icon(`<circle cx="12" cy="14" r="7.6" fill="none" stroke="currentColor" stroke-width="2.6"/>${line('M12 14V9.6M9.4 2.4h5.2M12 2.6v3M18.6 6l1.6 1.6')}`),
  ring: icon(`<path fill-rule="evenodd" d="M12 2a10 10 0 100 20 10 10 0 000-20zm0 6a4 4 0 110 8 4 4 0 010-8z" fill="currentColor"/><path d="M8 3l2.4 5M16 3l-2.4 5M8 21l2.4-5M16 21l-2.4-5" stroke="#fff8ec" stroke-width="2.4"/>`),
  sun: icon(`<circle cx="12" cy="12" r="5" fill="currentColor"/>${line('M12 1.8v2.4M12 19.8v2.4M1.8 12h2.4M19.8 12h2.4M4.8 4.8l1.7 1.7M17.5 17.5l1.7 1.7M19.2 4.8l-1.7 1.7M6.5 17.5l-1.7 1.7')}`),
  friends: icon('<circle cx="8" cy="7.4" r="4" fill="currentColor"/><circle cx="17" cy="8.4" r="3.2" fill="currentColor"/><path d="M.8 20.6c0-5 3-7.4 7.2-7.4s7.2 2.4 7.2 7.4zM16.8 20.6c.2-3-.6-5.4-2-7 5-1.4 8.4 1.6 8.4 7z" fill="currentColor"/>'),
  sliders: icon(`${line('M3 6h18M3 12h18M3 18h18', 2.2)}<circle cx="8" cy="6" r="3" fill="currentColor"/><circle cx="16" cy="12" r="3" fill="currentColor"/><circle cx="7" cy="18" r="3" fill="currentColor"/>`),
  sound: icon(`<path d="M2 9h4l6-5v16l-6-5H2z" fill="currentColor"/>${line('M15.5 9a4.5 4.5 0 010 6M18.4 6.400a8.4 8.4 0 010 11.2', 2.2)}`),
  pin: icon('<path fill-rule="evenodd" d="M12 1.6a7.8 7.8 0 00-7.8 7.800C4.2 15 12 22.6 12 22.600S19.8 15 19.8 9.400A7.8 7.8 0 0012 1.600zm0 5a2.9 2.9 0 110 5.8 2.9 2.9 0 010-5.800z" fill="currentColor"/>'),
  next: icon(line('M4 12h15M13 5.600l6.4 6.4-6.4 6.4', 3.2)),
  back: icon(line('M20 12H5M11 5.600L4.6 12l6.4 6.4', 3.2)),
  copy: icon('<rect x="7.6" y="7.6" width="13" height="14" rx="3" fill="currentColor"/><path d="M4.6 16.400V5.600a3 3 0 013-3h8" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>'),
  again: icon(line('M20 12a8 8 0 11-2.6-5.900M20.4 2.600v4.800h-4.8', 3)),
  skip: icon('<path d="M3 4.600l9 7.4-9 7.400zM12 4.600l9 7.4-9 7.400z" fill="currentColor"/>'),
  up: icon(line('M4.6 15.400L12 7.600l7.4 7.8', 3.8)), down: icon(line('M4.6 8.600L12 16.400l7.4-7.8', 3.8)),
  slow: icon('<rect x="4.6" y="4" width="5" height="16" rx="2.2" fill="currentColor"/><rect x="14.4" y="4" width="5" height="16" rx="2.2" fill="currentColor"/>'),
  launch: icon('<path d="M12 1.600l6.2 7h-3.700v6h-5v-6H5.800z" fill="currentColor"/><path d="M2 21.400c5 0 6-3.6 10-3.600s5 3.6 10 3.600z" fill="currentColor"/>'),
  tube: icon(`<path d="M2 21.600C1 10 7 2.4 14 2.400c5.4 0 8.4 4 8.4 8 0 4.4-3.4 7-6.8 7-3 0-5-2-5-4.6 0-2.2 1.6-3.8 3.6-3.8 1.6 0 2.8 1 2.8 2.6" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>`),
  pump: icon(`<path d="M13.8 1.600L4.6 13.400h6l-1.4 9 9.6-12.400h-6.200z" fill="currentColor"/>`),
} as const;
export type IconName = keyof typeof ICONS;

/** Bombo, a small wave with sunglasses. The mouth says how it went. */
export const mascot = (mood: 'grin' | 'cheer' | 'phew' = 'grin'): string => svg('0 0 150 130', `
<path d="M8 122C6 74 26 20 76 14c34-4 60 16 58 42-1 18-22 26-34 15-6-6-4-16 5-17-8-12-30-6-34 16-5 26 20 44 66 52z" fill="#12c9c0" stroke="#2b1055" stroke-width="6" stroke-linejoin="round"/>
<path d="M20 116C20 78 36 38 70 30c-22 20-30 54-20 86z" fill="#0a9fb0"/>
<path d="M36 50C46 26 70 10 98 16c22 4 36 22 32 42-2 10-14 14-22 9 10-2 13-12 8-20-8-13-24-16-38-10-3 9-13 9-16 3-3 10-14 13-18 6-2 6-7 7-8 4z" fill="#fff8ec" stroke="#2b1055" stroke-width="5" stroke-linejoin="round"/>
<g stroke="#2b1055" stroke-width="5" stroke-linejoin="round"><path d="M22 66h28q4 0 3 5l-2 9q-2 8-11 8h-6q-8 0-10-8zM58 66h26q4 0 2 5l-3 9q-2 8-10 8h-5q-8 0-9-8z" fill="#2b1055"/><path d="M14 66h74"/></g>
<path d="M29 72l7 0-5 9zM64 72l7 0-5 9z" fill="#ff7fb2"/>
${mood === 'cheer' ? '<path d="M36 94h36q-2 22-18 22T36 94z" fill="#fff" stroke="#2b1055" stroke-width="5" stroke-linejoin="round"/><path d="M44 108q10-6 20 0-4 7-10 7t-10-7z" fill="#ff4f7b"/>'
  : mood === 'phew' ? '<ellipse cx="54" cy="103" rx="8" ry="7" fill="#fff" stroke="#2b1055" stroke-width="5"/><path d="M96 78q9 12 0 18-9-6 0-18z" fill="#bff4ff" stroke="#2b1055" stroke-width="4"/>'
  : '<path d="M36 96q18 18 36-2" fill="none" stroke="#2b1055" stroke-width="6" stroke-linecap="round"/>'}`);

/** The two round letters of the name are drawn, not typed: a sun with shades on, and the inside of a barrel. */
export const LOGO_SUN = svg('0 0 100 100', '<g class="rays">' + Array.from({ length: 12 }, (_, i) => `<path d="M46 9L50 -4 54 9z" fill="#ffd23e" stroke="#2b1055" stroke-width="3" stroke-linejoin="round" transform="rotate(${i * 30} 50 50)"/>`).join('') + '</g><circle cx="50" cy="50" r="38" fill="#ffc21f"/><path d="M20 38h60" stroke="#2b1055" stroke-width="5"/><path d="M20 38h27l-3 14q-2 7-10 7-9 0-11-8zM53 38h27l-3 13q-2 8-11 8-8 0-10-7z" fill="#2b1055"/><path d="M27 43h8l-6 9zM60 43h8l-6 9z" fill="#ff7fb2"/><path d="M34 69q16 14 32 0" fill="none" stroke="#2b1055" stroke-width="5.5" stroke-linecap="round"/>');
export const LOGO_TUBE = svg('0 0 100 100', '<circle cx="50" cy="50" r="38" fill="#12c9c0"/><path d="M12 54A38 38 0 0150 12c26 0 38 18 37 34-2 18-18 28-32 24-12-4-16-18-8-26 6-6 16-3 17 4" fill="none" stroke="#fff8ec" stroke-width="8" stroke-linecap="round"/><path d="M15 66q14-10 26 2t26 4 18-6A38 38 0 0115 66z" fill="#0a7f9c"/>');
