(() => {
  'use strict'
  const root = document.documentElement
  const $ = (selector, container = document) => container.querySelector(selector)
  const $$ = (selector, container = document) => [...container.querySelectorAll(selector)]
  const persist = (key, value) => { try { localStorage.setItem(key, value) } catch {} }
  const mobile = matchMedia('(max-width: 960px)')
  const dark = matchMedia('(prefers-color-scheme: dark)')
  const navigation = $('#sidebar-content')
  const drawer = $('#drawer')
  const toggle = $('#toggle-nav')
  const viewer = $('#viewer')
  const search = $('#search')
  const input = $('#query')
  const buttons = $$('[data-show]')
  const fold = value => value.toLocaleLowerCase(root.lang).normalize('NFKD')
    // Match optional Latin accents, Arabic vowel marks and elongation in both search boxes.
    .replace(/[\u0300-\u036f\u0640\u064b-\u065f\u0670]/g, '')
    .replace(/\bcash[\s-]*app\b/g, 'cash app')
    .replace(/\s+/g, ' ').trim()

  function updateTheme() {
    const mode = root.dataset.mode
    root.dataset.theme = mode === 'system' ? (dark.matches ? 'dark' : 'light') : mode
    for (const button of $$('[data-theme-value]'))
      button.setAttribute('aria-pressed', String(mode === button.dataset.themeValue))
    for (const source of $$('picture source'))
      source.media = root.dataset.theme === 'dark' ? 'all' : 'not all'
  }
  dark.addEventListener('change', updateTheme)
  for (const button of $$('[data-theme-value]')) button.addEventListener('click', () => {
    root.dataset.mode = button.dataset.themeValue
    persist('help.theme', root.dataset.mode)
    updateTheme()
    $('#themes').close()
  })
  updateTheme()

  function revealActive() {
    const active = $('#topics [aria-current]')
    if (!active) return
    const list = $('#topics')
    const visible = list.getBoundingClientRect()
    const rect = active.getBoundingClientRect()
    if (rect.top < visible.top || rect.bottom > visible.bottom)
      list.scrollTop += rect.top - visible.top - list.clientHeight / 3
  }
  function updateSidebar() {
    const collapsed = root.hasAttribute('data-collapsed')
    toggle.setAttribute('aria-expanded', String(!collapsed))
    toggle.setAttribute('aria-label', collapsed ? toggle.dataset.expand : toggle.dataset.collapse)
    toggle.title = toggle.getAttribute('aria-label')
    if (mobile.matches) drawer.append(navigation)
    else {
      drawer.close()
      $('#sidebar').append(navigation)
      if (!collapsed) revealActive()
    }
  }
  toggle.addEventListener('click', () => {
    persist('help.collapsed', root.toggleAttribute('data-collapsed'))
    updateSidebar()
  })
  mobile.addEventListener('change', updateSidebar)
  updateSidebar()
  navigation.addEventListener('click', event => {
    if (drawer.open && event.target.closest('a')) drawer.close()
  })

  function show(dialog) {
    if (dialog.open) return
    if (drawer.open) drawer.close()
    if (dialog === search) {
      input.value = ''
      drawSearch()
    }
    dialog.showModal()
    if (dialog === search) input.focus({ preventScroll: true })
    if (dialog === drawer) revealActive()
    if (dialog.id === 'languages') {
      for (const link of $$('a[hreflang]', dialog)) {
        const params = new URLSearchParams(location.search)
        params.delete('lang')
        link.search = params.toString()
        link.hash = location.hash
      }
      $('a[aria-current]', dialog)?.focus()
    }
  }
  for (const button of buttons) {
    button.setAttribute('aria-haspopup', 'dialog')
    button.addEventListener('click', () => show(document.getElementById(button.dataset.show)))
  }
  for (const dialog of $$('dialog')) {
    let backdrop = false
    dialog.addEventListener('pointerdown', event => {
      const r = dialog.getBoundingClientRect()
      backdrop = event.target === dialog && (event.clientX < r.left || event.clientY < r.top ||
        event.clientX > r.right || event.clientY > r.bottom)
    })
    dialog.addEventListener('click', event => {
      if ((backdrop && event.target === dialog) || event.target.closest('[data-dismiss]')) dialog.close()
      backdrop = false
    })
  }
  const grid = $('.language-grid')
  const choices = $$('a[hreflang]', grid)
  grid.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.isComposing) return
    const index = choices.indexOf(event.target)
    if (index === -1) return
    const columns = getComputedStyle(grid).gridTemplateColumns.split(' ').length
    const direction = root.dir === 'rtl' ? -1 : 1
    const next = {
      ArrowRight: index + direction, ArrowLeft: index - direction,
      ArrowUp: index - columns, ArrowDown: index + columns,
      Home: 0, End: choices.length - 1,
    }[event.key]
    if (next === undefined) return
    event.preventDefault()
    choices[next]?.focus()
  })
  for (const link of choices) link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
    const code = link.hreflang
    persist('paysum.language.v1', code)
    try {
      if (location.hostname === 'help.paysum.io')
        document.cookie = 'ps_language=' + code + '; Path=/; Domain=paysum.io; Max-Age=31536000; SameSite=Lax; Secure'
    } catch {}
    $('#languages').close()
  })
  if (!/Mac|iPhone|iPad/.test(navigator.platform)) $('.search-button kbd').textContent = 'Ctrl K'
  document.addEventListener('keydown', event => {
    if (event.isComposing || event.altKey || event.shiftKey) return
    const shortcut = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k'
    if (shortcut || (event.key === '/' && !event.target.matches('input,textarea,[contenteditable]'))) {
      if ($('dialog[open]:not(#drawer):not(#search)')) return
      event.preventDefault()
      if (search.open) input.select()
      else show(search)
    }
  })

  const message = $('#search-message')
  const list = $('#results')
  const error = $('#retry')
  const empty = $('#search-empty')
  let rows, loading = false, selected = -1
  function select(index, scroll) {
    if (!list.children.length) return
    if (selected !== -1) list.children[selected]?.setAttribute('aria-selected', 'false')
    selected = (index + list.children.length) % list.children.length
    const option = list.children[selected]
    option.setAttribute('aria-selected', 'true')
    input.setAttribute('aria-activedescendant', option.id)
    if (scroll) option.scrollIntoView({ block: 'nearest' })
  }
  function find(text) {
    if (!text) return rows.slice(0, 7)
    const words = text.split(' ')
    const score = row => {
      const [title, topic, desc, body] = row.search
      let relevance = title === text ? 300 : title.startsWith(text) ? 160 : title.includes(text) ? 80 : 0
      for (const word of words) {
        if (title.includes(word)) relevance += 15
        else if (desc.includes(word)) relevance += 8
        else if (topic.includes(word)) relevance += 5
        else if (body.includes(word)) relevance += 2
        else return 0
      }
      return relevance
    }
    return rows.map(row => ({ row, score: score(row) })).filter(hit => hit.score > 0)
      .sort((a, b) => b.score - a.score).map(hit => hit.row)
  }
  function drawSearch() {
    if (!rows) {
      if (!loading) void loadIndex()
      return
    }
    const query = fold(input.value)
    const hits = find(query)
    message.textContent = query ? (hits.length ? message.dataset.results : message.dataset.empty) : message.dataset.heading
    list.replaceChildren()
    input.removeAttribute('aria-activedescendant')
    selected = -1
    empty.hidden = hits.length !== 0
    const result = $('#result').content.firstElementChild
    const fragment = document.createDocumentFragment()
    hits.forEach(({ url, title, group }, index) => {
      const option = result.cloneNode(true)
      option.id = 'hit-' + index
      option.href = url
      $('strong', option).textContent = title
      $('small', option).textContent = group
      option.setAttribute('aria-selected', 'false')
      option.addEventListener('pointermove', event => {
        if (event.pointerType === 'mouse') select(index, false)
      })
      fragment.append(option)
    })
    list.append(fragment)
    list.scrollTop = 0
    select(0, false)
  }
  async function loadIndex() {
    loading = true
    error.hidden = true
    message.textContent = message.dataset.loading
    try {
      const response = await fetch(search.dataset.index, { signal: AbortSignal.timeout(10000) })
      if (!response.ok) throw new Error()
      const items = await response.json()
      rows = items.map(([url, title, group, desc, body]) => ({
        url, title, group, search: [title, group, desc, body].map(fold),
      }))
      drawSearch()
    } catch {
      message.textContent = message.dataset.error
      error.hidden = false
    } finally { loading = false }
  }
  input.addEventListener('input', drawSearch)
  error.addEventListener('click', () => { input.focus(); drawSearch() })
  input.addEventListener('keydown', event => {
    if (event.isComposing || !list.children.length) return
    if (event.key === 'Enter' && selected >= 0) {
      event.preventDefault()
      list.children[selected].click()
    } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      select(selected + (event.key === 'ArrowDown' ? 1 : -1), true)
    }
  })
  search.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !event.isComposing) { event.preventDefault(); search.close() }
  })
  const filter = $('.filter input')
  if (filter) {
    const groups = $$('.directory .group')
    const format = new Intl.NumberFormat(root.lang)
    function apply() {
      const terms = fold(filter.value).split(' ')
      let count = 0
      for (const group of groups) {
        for (const link of $$('.guide-link', group)) {
          const label = fold($('h2', group).textContent + ' ' +
            (link.closest('.subgroup')?.querySelector('h3')?.textContent || '') + ' ' + link.textContent)
          link.hidden = !terms.every(term => label.includes(term))
          if (!link.hidden) count++
        }
        for (const sub of $$('.subgroup', group)) sub.hidden = !$('.guide-link:not([hidden])', sub)
        group.hidden = !$('.guide-link:not([hidden])', group)
      }
      $('#matches').textContent = format.format(count)
      $('.empty-list').hidden = count > 0
    }
    filter.addEventListener('input', apply)
    $('#clear-filter').addEventListener('click', () => { filter.value = ''; apply(); filter.focus() })
    window.addEventListener('pageshow', apply)
  }

  const copy = $('#copy-link')
  let copyTimer
  copy?.addEventListener('click', async () => {
    const link = location.origin + location.pathname + location.hash
    try {
      await navigator.clipboard.writeText(link)
      clearTimeout(copyTimer)
      copy.toggleAttribute('data-copied', true)
      $('span', copy).textContent = copy.dataset.done
      copy.setAttribute('aria-label', copy.dataset.done)
      copyTimer = setTimeout(() => {
        copy.removeAttribute('data-copied')
        $('span', copy).textContent = copy.dataset.link
        copy.setAttribute('aria-label', copy.dataset.link)
      }, 1800)
    } catch {
      const field = $('#copy input')
      field.value = link
      show($('#copy'))
      field.select()
    }
  })
  const field = $('.viewer-image')
  const zoom = $('#zoom')
  function scale(pointer) {
    const image = $('img', field)
    if (!image) return
    const before = image.getBoundingClientRect()
    const hit = pointer?.target === image && pointer.detail > 0
    const x = hit ? (pointer.clientX - before.left) / before.width : 0.5
    const y = hit ? (pointer.clientY - before.top) / before.height : 0.5
    const active = viewer.toggleAttribute('data-zoom')
    zoom.setAttribute('aria-label', active ? zoom.dataset.out : zoom.dataset.in)
    if (active) {
      image.style.width = Math.max(image.naturalWidth, before.width * 2) + 'px'
      const after = image.getBoundingClientRect()
      const box = field.getBoundingClientRect()
      field.scrollLeft = after.left - box.left + x * after.width - field.clientWidth / 2
      field.scrollTop = after.top - box.top + y * after.height - field.clientHeight / 2
    } else {
      image.style.removeProperty('width')
      field.scrollTo(0, 0)
    }
  }
  for (const link of $$('[data-image]')) link.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !viewer.showModal) return
    event.preventDefault()
    const image = new Image()
    image.alt = $('img', link).alt
    image.src = root.dataset.theme === 'dark' ? link.dataset.dark : link.href
    $('.dialog-bar span', viewer).textContent = image.alt
    field.replaceChildren(image)
    field.scrollTo(0, 0)
    show(viewer)
  })
  field.addEventListener('click', event => { if (event.target.tagName === 'IMG') scale(event) })
  zoom.addEventListener('click', scale)
  viewer.addEventListener('close', () => {
    field.replaceChildren()
    viewer.removeAttribute('data-zoom')
    zoom.setAttribute('aria-label', zoom.dataset.in)
  })
  const headings = $$('.contents a')
  if (headings.length) {
    const sections = headings.map(a => document.getElementById(a.hash.slice(1)))
    let current, frame
    const mark = () => {
      frame = null
      const next = headings[Math.max(0, sections.findLastIndex(h => h.getBoundingClientRect().top <= 130))]
      if (current === next) return
      current?.removeAttribute('aria-current')
      next.setAttribute('aria-current', 'location')
      current = next
    }
    window.addEventListener('scroll', () => { frame ??= requestAnimationFrame(mark) }, { passive: true })
    mark()
  }
  const status = $('#status')
  const observe = new IntersectionObserver(async ([entry]) => {
    if (!entry.isIntersecting) return
    observe.disconnect()
    try {
      const r = await fetch('https://status.paysum.io/index.json', { credentials: 'omit', signal: AbortSignal.timeout(5000) })
      if (!r.ok) return
      const feed = await r.json()
      const states = (feed.included ?? []).filter(r => r.type === 'status_page_resource').map(r => r.attributes?.status)
      const aggregate = feed.data?.attributes?.aggregate_state
      const state = ['downtime', 'degraded'].find(s => s === aggregate || states.includes(s)) ||
        (aggregate === 'operational' ? aggregate : null)
      if (state) { status.dataset.state = state; status.textContent = status.dataset[state] }
    } catch {}
  })
  observe.observe(status)
})()
