/**
 * Tokens de la reconstrucción. Fuente: video/production/REBUILD-DESIGN-SYSTEM.md
 */
export const T = {
  color: {
    ivory: '#F4EFE4',
    ivoryDeep: '#EBE4D6',
    cream: '#FFFCF7',
    warmWhite: '#FFFFFF',
    olive: '#7C9A4A',
    oliveDeep: '#5B7534',
    oliveInk: '#3F5424',
    oliveSoft: '#E7EEDC',
    oliveMist: '#F3F6EC',
    charcoal: '#2A2A28',
    charcoal2: '#5C5A55',
    charcoal3: '#8A8680',
    line: 'rgba(42, 42, 40, 0.08)',
    lineStrong: 'rgba(42, 42, 40, 0.14)',
    blocked: '#D9D4C8',
    caution: '#C4A574',
  },
  radius: {
    xs: 6,
    sm: 10,
    md: 14,
    lg: 20,
  },
  shadow: {
    contact: '0 1px 2px rgba(42,42,40,0.04), 0 12px 32px rgba(42,42,40,0.06)',
    lift: '0 2px 4px rgba(42,42,40,0.06), 0 18px 40px rgba(42,42,40,0.10)',
    near: '0 8px 20px rgba(42,42,40,0.12)',
  },
  font: {
    display: 'Comfortaa, ui-rounded, system-ui, sans-serif',
    ui: 'Montserrat, ui-sans-serif, system-ui, sans-serif',
  },
} as const;

export const FONT_IMPORT =
  "@import url('https://fonts.googleapis.com/css2?family=Comfortaa:wght@600;700&family=Montserrat:wght@500;600;700&display=swap');";
