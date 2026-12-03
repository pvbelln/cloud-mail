export const VALID_THEMES = ['light', 'dark', 'aero', 'liquid-glass']

export function isAeroTheme(theme) {
  return theme === 'aero' || theme === 'aero-new' || theme === 'aero-classic'
}

export function isLiquidGlassTheme(theme) {
  return theme === 'liquid-glass'
}

export function normalizeTheme(theme, dark = false) {
  if (isAeroTheme(theme)) {
    return 'aero'
  }
  if (VALID_THEMES.includes(theme)) {
    return theme
  }
  return dark ? 'dark' : 'light'
}

export function getThemeMetaColor(theme, isMobile) {
  if (theme === 'dark') {
    return isMobile ? '#141414' : '#000000'
  }
  if (theme === 'aero') {
    return isMobile ? '#2788dc' : '#cbe8ff'
  }
  if (theme === 'liquid-glass') {
    return isMobile ? '#eaf2ff' : '#eef4ff'
  }
  return isMobile ? '#191A23' : '#F1F1F1'
}

export function applyThemeToDocument(theme) {
  const normalized = normalizeTheme(theme)
  const root = document.documentElement

  root.classList.toggle('dark', normalized === 'dark')
  root.classList.toggle('theme-aero', normalized === 'aero')
  root.classList.toggle('theme-liquid-glass', normalized === 'liquid-glass')
  root.classList.remove('theme-aero-new', 'theme-aero-classic')

  const isMobile = !window.matchMedia('(pointer: fine) and (hover: hover)').matches
  document.getElementById('theme-color-meta')?.setAttribute(
    'content',
    getThemeMetaColor(normalized, isMobile)
  )

  return normalized
}
