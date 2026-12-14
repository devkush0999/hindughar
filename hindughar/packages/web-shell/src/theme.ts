import type { CSSProperties } from 'react';
import { elevation, layout, radius, space, themes, touchTarget, typography } from '@hg/design-tokens';

const rem = (n: number) => n / 16 + 'rem';

export const variables = {
  ...Object.fromEntries(Object.entries(themes.light).flatMap(([name, light]) => [
    ['--' + name, 'light-dark(' + light + ',' + themes.dark[name as keyof typeof themes.dark] + ')'],
  ])),
  ...Object.fromEntries(Object.entries(space).map(([key, value]) => ['--space-' + key, rem(value)])),
  ...Object.fromEntries(Object.entries(typography).map(([key, v]) =>
    ['--' + key, v.weight + ' ' + rem(v.fontSize) + '/' + rem(v.lineHeight) + ' var(--family)'])),
  '--card': rem(radius.card), '--control': rem(radius.control), '--target': rem(touchTarget),
  '--max': rem(layout(768).maxContent),
  '--lift': [elevation.x, elevation.y, elevation.blur].map(rem).join(' ') +
    ' color-mix(in srgb, var(--shadow) ' + elevation.opacity * 100 + '%, transparent)',
} as CSSProperties;
