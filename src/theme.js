// Design tokens taken directly from tonscan.org's shipped CSS custom
// properties (--body-background, --card-*, --blue-bright, --big-blue-button-*,
// --badge-*, etc. for both [data-theme=dark] and the default/light theme),
// and its real font stack: Inter for UI text, Ubuntu Mono for
// hashes/addresses/technical values.

export const palette = {
  dark: {
    bg: '#0e151b',
    text: '#e9eef4',
    textMuted: '#8d9aa7',
    card: '#161d25',
    cardBorder: '#232d38',
    cardRowSeparator: '#1f2933',
    cardShadow: 'rgba(0, 0, 0, 0.35)',
    headerBg: 'rgba(14, 21, 27, 0.78)',
    headerBorder: 'hsla(0, 0%, 100%, 0.06)',
    muted: 'rgba(141, 170, 200, 0.1)',
    accent: '#4aa3ff',
    accentSoft: 'rgba(74, 163, 255, 0.12)',
    button: '#3390ff',
    buttonHover: '#2a82ea',
    success: '#4cd471',
    successSoft: 'rgba(76, 212, 113, 0.14)',
    danger: '#ff6b60',
    dangerSoft: 'rgba(255, 107, 96, 0.14)',
    sliderTrack: '#3a4a5c',
    sliderThumb: '#4aa3ff',
  },
  light: {
    bg: '#f8f9fa',
    text: '#24292f',
    textMuted: '#868686',
    card: '#ffffff',
    cardBorder: '#e6e9f0',
    cardRowSeparator: '#eef0f6',
    cardShadow: 'rgba(189, 197, 209, 0.25)',
    headerBg: 'rgba(255, 255, 255, 0.8)',
    headerBorder: 'rgba(20, 30, 45, 0.08)',
    muted: 'rgba(155, 162, 176, 0.14)',
    accent: '#0069ff',
    accentSoft: 'rgba(56, 139, 253, 0.1)',
    button: '#1f7bff',
    buttonHover: '#0067fa',
    success: '#02977e',
    successSoft: 'rgba(0, 201, 167, 0.2)',
    danger: '#f74b4c',
    dangerSoft: 'rgba(238, 80, 95, 0.18)',
    sliderTrack: '#d9d9d9',
    sliderThumb: '#0069ff',
  },
};

export const fonts = {
  sans: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Ubuntu, Arial, sans-serif",
  mono: "'Ubuntu Mono', 'SFMono-Regular', Menlo, Consolas, monospace",
};

export const fontImport =
  "@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Ubuntu+Mono:wght@400;700&display=swap');";

export const t = (isDark) => (isDark ? palette.dark : palette.light);