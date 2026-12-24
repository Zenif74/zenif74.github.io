export function el<K extends keyof HTMLElementTagNameMap>(tag: K, cls = '', text = '', parent?: HTMLElement): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text) e.textContent = text;
  parent?.appendChild(e);
  return e;
}
export function button(label: string, onClick: () => void, parent: HTMLElement, cls = ''): HTMLButtonElement {
  const b = el('button', cls, '', parent);
  setLabel(b, label);
  b.type = 'button';
  b.addEventListener('click', onClick);
  return b;
}
/** Key names in brackets go in their own span, so that touch players do not see them. */
export function setLabel(b: HTMLElement, label: string): void {
  b.replaceChildren();
  for (const part of label.split(/( \([^)]*\))/)) if (part.startsWith(' (')) el('span', 'key', part, b); else if (part) b.append(part);
}
export const fmt = (n: number): string => Math.round(n).toLocaleString('en-US');
export const clock = (s: number): string => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
