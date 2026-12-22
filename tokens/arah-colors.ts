// ARAH colours for canvas, D3 and WebGL code, which can't read CSS variables.

export type ColorMode = 'dark' | 'light';

export const ARAH_COLORS = {
  dark: {
    signature: '#00338F',
    sea: '#026BE3',
    electric: '#00CCFF',
    aqua: '#45D6C5',
    ice: '#EDF3F8',
    abyss: '#06101C',
    trench: '#0B1726',
    hull: '#122033',
    ok: '#4ADE80',
    warn: '#FBBF24',
    alert: '#F87171',
    info: '#A5B4FC',
    'ok-mark': '#4ADE80',
    'warn-mark': '#FBBF24',
    'alert-mark': '#F87171',
    'on-mark': '#0B1220',
    mist: '#8E9DB2',
    shade: '#000000',
  },
  light: {
    signature: '#00338F',
    sea: '#026BE3',
    electric: '#0079A8',
    aqua: '#00857A',
    ice: '#0A1A2C',
    abyss: '#EFF4F8',
    trench: '#FFFFFF',
    hull: '#FFFFFF',
    ok: '#15803D',
    warn: '#B45309',
    alert: '#C8323F',
    info: '#4F46E5',
    'ok-mark': '#16A34A',
    'warn-mark': '#F59E0B',
    'alert-mark': '#DC2626',
    'on-mark': '#FFFFFF',
    mist: '#5A687B',
    shade: 'rgba(10, 26, 44, 0.4)',
  },
} as const satisfies Record<ColorMode, Record<string, string>>;

// Live dots by day use the solid mark green, brighter than text-safe ok.
export const LIVE_MARK_LIGHT = ARAH_COLORS.light['ok-mark'];

export const colorsFor = (mode: ColorMode) => ARAH_COLORS[mode];
