/**
 * Sistema visual AgendaPets — derivado del logo y de las capturas de producto.
 * Sage oliva, crema cálida, tinta. Sin paleta inventada.
 */
export const DS = {
  color: {
    brand: '#7C9A4A',
    brandDark: '#5B7534',
    brandDeep: '#3F5424',
    brandSoft: '#E7EEDC',
    brandMist: '#F3F6EC',
    bg: '#F4EFE4',
    bgDeep: '#EBE4D6',
    surface: '#FFFcf7',
    surfaceRaised: '#FFFFFF',
    ink: '#2A2A28',
    inkSecondary: '#5C5A55',
    inkMuted: '#8A8680',
    line: 'rgba(42, 42, 40, 0.08)',
    lineStrong: 'rgba(42, 42, 40, 0.14)',
    success: '#5B7534',
    successSoft: '#E7EEDC',
    caution: '#C4A574',
    occupied: '#D9D4C8',
    occupiedText: '#7A766F',
    focus: '#5B7534',
  },
  radius: {
    xs: 6,
    sm: 10,
    md: 14,
    lg: 20,
    xl: 28,
    full: 999,
  },
  space: {
    1: 4,
    2: 8,
    3: 12,
    4: 16,
    5: 20,
    6: 24,
    8: 32,
    10: 40,
    12: 48,
  },
  type: {
    display: 40,
    title: 28,
    heading: 20,
    body: 15,
    caption: 12,
    micro: 11,
  },
  shadow: {
    rest: '0 1px 2px rgba(42,42,40,0.04), 0 12px 32px rgba(42,42,40,0.06)',
    raised: '0 8px 28px rgba(42,42,40,0.10)',
    focus: '0 0 0 3px rgba(123,154,74,0.28)',
  },
  border: {
    hairline: '1px solid rgba(42, 42, 40, 0.08)',
    strong: '1px solid rgba(42, 42, 40, 0.14)',
    brand: '1.5px solid #7C9A4A',
  },
  font: {
    display: 'Comfortaa, ui-rounded, system-ui, sans-serif',
    ui: 'Montserrat, ui-sans-serif, system-ui, sans-serif',
  },
  motion: {
    damping: 20,
    stiffness: 90,
    mass: 0.85,
  },
} as const;

/** Compatibilidad con componentes legacy. */
export const THEME = {
  colors: {
    sage: DS.color.brand,
    sageDark: DS.color.brandDark,
    sageLight: DS.color.brandSoft,
    sand: DS.color.bg,
    sandLight: DS.color.bg,
    sandDark: DS.color.bgDeep,
    ink: DS.color.ink,
    inkMuted: DS.color.inkSecondary,
    inkLight: DS.color.inkMuted,
    terracotta: '#C4A574',
    white: DS.color.surfaceRaised,
    border: DS.color.line,
    shadow: 'rgba(42, 42, 40, 0.10)',
  },
  fonts: {
    heading: DS.font.display,
    body: DS.font.ui,
  },
  borderRadius: {
    sm: `${DS.radius.sm}px`,
    md: `${DS.radius.md}px`,
    lg: `${DS.radius.lg}px`,
    full: '9999px',
  },
};
