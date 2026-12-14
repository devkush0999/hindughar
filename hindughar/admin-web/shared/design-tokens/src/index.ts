export const colors = {
  paper: '#FFF9EF', surface: '#FFFFFF', ink: '#291B26', primary: '#772343',
  accent: '#FFC363', verified: '#0D6055', changed: '#94350F',
} as const;

const light = {
  ...colors, onPrimary: '#FFFFFF', muted: '#68525A', outline: '#DCCDC9',
  verifiedSurface: '#E3F4ED', changedSurface: '#FFE8CD',
  cancelled: '#93263D', cancelledSurface: '#FDE7EC', focus: '#0D6055',
  shadow: '#291B26',
} as const;

type Palette = { readonly [K in keyof typeof light]: string };
export const themes = {
  light,
  dark: {
    paper: '#20151D', surface: '#31232C', ink: '#FFF9EF', primary: '#FFC363',
    onPrimary: '#291B26', accent: '#FFC363', muted: '#DDC8D1', outline: '#604654',
    verified: '#9EE6D4', verifiedSurface: '#163D39',
    changed: '#FFCE99', changedSurface: '#502F20',
    cancelled: '#FFBAC5', cancelledSurface: '#532432',
    focus: '#9EE6D4', shadow: '#000000',
  },
} as const satisfies Record<'light' | 'dark', Palette>;
export type Mode = keyof typeof themes;
export type { Palette };

export const space = { xs: 4, sm: 8, md: 12, lg: 16, xl: 20, xxl: 24, section: 32 } as const;
export const radius = { control: 12, card: 16, pill: 999 } as const;
export const touchTarget = 48;
export const elevation = { x: 0, y: 4, blur: 16, opacity: 0.08, android: 2 } as const;
export const icons = { size: 20, strokeWidth: 2 } as const;

export const typography = {
  caption: { fontSize: 14, lineHeight: 22, weight: 500 },
  body: { fontSize: 16, lineHeight: 24, weight: 500 },
  action: { fontSize: 16, lineHeight: 24, weight: 700 },
  title: { fontSize: 22, lineHeight: 30, weight: 700 },
  heading: { fontSize: 28, lineHeight: 38, weight: 700 },
} as const;
export type TextRole = keyof typeof typography;

export function layout(width: number) {
  const gutter = width < 360 ? space.lg : width < 768 ? space.xl : space.section;
  return { gutter, maxContent: 880 };
}

export function statusTone(state: 'confirmed' | 'changed' | 'cancelled', palette: Palette) {
  const role = state === 'confirmed' ? 'verified' : state;
  return { color: palette[role], backgroundColor: palette[`${role}Surface`] };
}
