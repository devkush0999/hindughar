import { test } from 'node:test';
import assert from 'node:assert/strict';
import { layout, themes, statusTone, typography, touchTarget } from '@hg/design-tokens';

function luminance(hex: string) {
  assert.match(hex, /^#[0-9a-f]{6}$/i);
  const channel = (start: number) => {
    const v = parseInt(hex.slice(start, start + 2), 16) / 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  };
  return channel(1) * 0.2126 + channel(3) * 0.7152 + channel(5) * 0.0722;
}

function contrast(a: string, b: string) {
  const x = luminance(a), y = luminance(b);
  assert.ok((Math.max(x,y) + 0.05) / (Math.min(x,y) + 0.05) >= 4.5, a + ' on ' + b);
}

for (const [mode, palette] of Object.entries(themes)) {
  test(mode + ' text and status contrast', () => {
    for (const bg of [palette.surface, palette.paper]) {
      for (const fg of [palette.ink, palette.muted, palette.primary, palette.focus]) contrast(fg,bg);
    }
    contrast(palette.onPrimary, palette.primary);
    for (const state of ['confirmed','changed','cancelled'] as const) {
      const tone = statusTone(state,palette);
      contrast(tone.color, tone.backgroundColor);
    }
  });
}

test('H01 spacing, typography and touch targets', () => {
  assert.deepEqual([320,390,768].map(w => layout(w).gutter), [16,20,32]);
  assert.ok(touchTarget >= 48);
  assert.equal(typography.body.fontSize,16);
  assert.equal(typography.heading.lineHeight,38);
});
