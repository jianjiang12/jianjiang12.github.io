// Resolve the visitor's theme in the head, before the first paint.
(() => {
  const settings = document.currentScript.dataset
  const root = document.documentElement
  const key = 'theme-scheme'
  const system = window.matchMedia('(prefers-color-scheme: dark)')
  const day = Number(settings.dayStart)
  const night = Number(settings.nightStart)
  let timer

  function readPreference () {
    try {
      const saved = localStorage.getItem(key) || localStorage.getItem('darkmode:color-scheme')
      if (['auto', 'light', 'dark', 'system'].includes(saved)) return saved
    } catch {
      // The site also works with browser storage disabled.
    }
    return settings.default
  }

  let mode = readPreference()
  function apply () {
    clearTimeout(timer)
    let theme = mode
    if (mode === 'auto') {
      const now = new Date()
      const hour = now.getHours()
      theme = hour >= day && hour < night ? 'light' : 'dark'
      // Use a local calendar time, including on daylight-saving transitions.
      const next = new Date(now)
      next.setHours(hour < day ? day : hour < night ? night : day + 24, 0, 0, 0)
      timer = setTimeout(apply, next - now)
    } else if (mode === 'system') {
      theme = system.matches ? 'dark' : 'light'
    }
    if (root.dataset.theme !== theme) root.dataset.theme = theme
    document.querySelectorAll('#themeMenu [data-scheme]').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.scheme === mode))
    })
  }

  apply()
  document.addEventListener('DOMContentLoaded', () => {
    apply()
    document.getElementById('themeMenu')?.addEventListener('click', event => {
      const button = event.target.closest('[data-scheme]')
      if (!button) return
      mode = button.dataset.scheme
      apply()
      try {
        localStorage.setItem(key, mode)
      } catch {
        // Retain the selection for this page only.
      }
    })
  })
  system.addEventListener('change', () => { if (mode === 'system') apply() })
  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) {
      mode = readPreference()
      apply()
    }
  })
  // Recheck local time after sleep, tab suspension or a time zone change.
  window.addEventListener('pageshow', apply)
  window.addEventListener('focus', apply)
  document.addEventListener('visibilitychange', () => { if (!document.hidden) apply() })
})()
