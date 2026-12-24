import type { CDPSession, Page } from '@playwright/test';

type Point = { x: number; y: number; id: number };

/**
 * Several fingers on the glass. Chromium takes real touch events through its debugging protocol. WebKit has no way in for
 * more than one finger, so there the same events are made in the page: a touch event first, as Safari does, then the pointer event.
 */
export class Hand {
  private down = new Map<number, Point>();
  private page: Page; private cdp: CDPSession | null;
  private constructor(page: Page, cdp: CDPSession | null) { this.page = page; this.cdp = cdp; }
  static async on(p: Page): Promise<Hand> {
    const chromium = p.context().browser()?.browserType().name() === 'chromium';
    return new Hand(p, chromium ? await p.context().newCDPSession(p) : null);
  }

  private async send(type: 'touchStart' | 'touchMove' | 'touchEnd' | 'touchCancel', at: Point): Promise<void> {
    // At the end of a touch the list names the fingers that lift. The ones that stay would be lifted in its place.
    if (this.cdp) { await this.cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [at] : [...this.down.values()] }); return; }
    await this.page.evaluate(({ type, at }) => {
      const held = ((window as unknown as { fingers?: Map<number, Element> }).fingers ??= new Map());
      // A finger belongs to what it first touched until it lifts.
      const on = type === 'touchStart' ? document.elementFromPoint(at.x, at.y)! : held.get(at.id)!;
      if (type === 'touchStart') held.set(at.id, on); else if (type !== 'touchMove') held.delete(at.id);
      const touch = new Event(type.toLowerCase(), { bubbles: true, cancelable: true });
      Object.defineProperty(touch, 'touches', { value: [{ clientX: at.x, clientY: at.y }] });
      on.dispatchEvent(touch);
      const name = { touchStart: 'pointerdown', touchMove: 'pointermove', touchEnd: 'pointerup', touchCancel: 'pointercancel' }[type];
      on.dispatchEvent(new PointerEvent(name, { bubbles: true, cancelable: true, composed: true, pointerId: 100 + at.id, pointerType: 'touch', clientX: at.x, clientY: at.y, isPrimary: held.size <= 1 }));
    }, { type, at });
  }
  private async at(id: number, name: string, dx = 0): Promise<Point> {
    const b = (await this.page.locator(`.tb.${name}`).boundingBox())!;
    return { id, x: b.x + b.width / 2 + dx, y: b.y + b.height / 2 };
  }
  async press(id: number, name: string, dx = 0): Promise<void> { const p = await this.at(id, name, dx); this.down.set(id, p); await this.send('touchStart', p); }
  async slide(id: number, name: string): Promise<void> { const p = await this.at(id, name); this.down.set(id, p); await this.send('touchMove', p); }
  async lift(id: number): Promise<void> { const p = this.down.get(id)!; this.down.delete(id); await this.send('touchEnd', p); }
  /** The system takes every finger away, as for a swipe up to the home screen. */
  async cancel(id: number): Promise<void> { const p = this.down.get(id)!; this.down.clear(); await this.send('touchCancel', p); }
}
