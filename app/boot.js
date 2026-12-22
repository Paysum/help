(() => {
  const root = document.documentElement
  const codes = __LOCALES__
  const language = value => codes.find(code => code.toLowerCase() === value?.toLowerCase())
  const url = new URL(location.href)
  const pathLocale = language(url.pathname.split('/')[1])
  const route = pathLocale ? url.pathname.slice(pathLocale.length + 1) || '/' : url.pathname
  const query = language(url.searchParams.get('lang'))
  let preferred, theme
  try {
    theme = localStorage.getItem('help.theme') || localStorage.getItem('theme')
    root.toggleAttribute('data-collapsed', localStorage.getItem('help.collapsed') === 'true')
    preferred = language(document.cookie.match(/(?:^|; )ps_language=([a-zA-Z-]+)/)?.[1]) ||
      language(localStorage.getItem('paysum.language.v1'))
  } catch {}
  root.dataset.mode = ['light', 'dark'].includes(theme) ? theme : 'system'
  root.dataset.theme = root.dataset.mode === 'system' ?
    (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light') : root.dataset.mode
  const code = query || pathLocale || preferred || 'en'
  if (query || pathLocale) {
    try {
      localStorage.setItem('paysum.language.v1', code)
      if (location.hostname === 'help.paysum.io')
        document.cookie = 'ps_language=' + code + '; Path=/; Domain=paysum.io; Max-Age=31536000; SameSite=Lax; Secure'
    } catch {}
  }
  if (route === '/' || /^\/help(?:\/[a-z0-9-]+)?\/?$/.test(route)) {
    const slug = url.hash.slice(1)
    const legacy = ['/', '/help', '/help/'].includes(route) && __SLUGS__.includes(slug) &&
      (route === '/' || !__TOPICS__.includes(slug))
    url.pathname = (code === 'en' ? '' : '/' + code.toLowerCase()) +
      (legacy ? '/help/' + slug : route.replace(/\/$/, '') || '/')
    if (legacy) url.hash = ''
    if (query) url.searchParams.delete('lang')
    if (url.href !== location.href) location.replace(url)
  }
})()
