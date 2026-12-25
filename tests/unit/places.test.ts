import { describe, expect, it } from 'vitest';
import { PLACES, placeIndex, Tour } from '../../src/config/places.ts';
import { TIER, type Tier } from '../../src/config/quality.ts';
import { Rng } from '../../src/core/rng.ts';
import { layOut } from '../../src/render/scenery/layout.ts';
import { FEW } from '../../src/render/scenery/builder.ts';

const TIERS = Object.keys(FEW) as Tier[];

describe('the tour of beaches', () => {
  it('visits every beach before any comes back, and never the same one twice running', () => {
    for (let seed = 1; seed <= 40; seed++) {
      const r = new Rng(seed), tour = new Tour(() => r.next()), seen = Array.from({ length: PLACES.length * 6 }, () => tour.next());
      for (let i = 1; i < seen.length; i++) expect(seen[i]).not.toBe(seen[i - 1]);
      for (let i = 0; i < seen.length; i += PLACES.length) expect(new Set(seen.slice(i, i + PLACES.length)).size).toBe(PLACES.length);
    }
  });
  it('comes in a different order for different players', () => {
    const orders = new Set(Array.from({ length: 40 }, (_, seed) => { const r = new Rng(seed + 1), t = new Tour(() => r.next()); return PLACES.map(() => t.next()).join(); }));
    expect(orders.size).toBeGreaterThan(20);
  });
  it('finds a beach by its name in the address', () => {
    PLACES.forEach((p, i) => expect(placeIndex(p.id)).toBe(i));
  });
});

describe('the beaches', () => {
  it('are full of people everywhere, on every tier, within the triangles there are', () => {
    for (const tier of TIERS) for (const p of PLACES) for (const seed of [1, 7, 99]) {
      const b = layOut(p, new Rng(seed), FEW[tier]), tris = b.triangles;
      expect(b.cards.length, `${p.id} ${tier}`).toBeGreaterThan(tier === 'potato' ? 60 : 120);
      // The rest of the picture takes about half of the budget.
      expect(tris, `${p.id} ${tier}`).toBeLessThan(TIER[tier].budget.triangles * 0.5);
    }
  });
  it('are laid out anew for another visit, and the same for the same seed', () => {
    const at = (seed: number): string => layOut(PLACES[0]!, new Rng(seed), 1).cards.slice(0, 40).map((c) => c.x.toFixed(1)).join();
    expect(at(3)).toBe(at(3)); expect(at(3)).not.toBe(at(4));
  });
});
