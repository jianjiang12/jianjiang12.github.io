const hero = document.getElementById('home')
const controls = hero?.querySelector('.hero-controls')
if (controls && !hero.dataset.preview) {
  const stage = hero.querySelector('.hero-stage')
  const slides = [...stage.children]
  const dots = [...controls.querySelectorAll('[data-slide]')]
  const toggle = controls.querySelector('[data-toggle]')
  const announcement = controls.querySelector('[aria-live]')
  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  const delay = Number(controls.dataset.interval) * 1000
  let index = 0
  let playing = !motion.matches && delay > 0
  let visible = true
  let timer
  let preload

  function loadPhoto (slide) {
    const image = slide.querySelector('img[data-src]')
    if (!image) return
    // Reuse the news thumbnail on phones and the article cover on desktop.
    image.src = matchMedia('(max-width: 720px)').matches ? image.dataset.mobile : image.dataset.src
    delete image.dataset.src
    delete image.dataset.mobile
  }

  function schedule () {
    clearTimeout(timer)
    clearTimeout(preload)
    if (!playing || !visible || document.hidden || stage.querySelector('a:focus, .lab-actions a:hover, .hero-read:hover')) return
    const interval = delay || 10000
    preload = setTimeout(() => loadPhoto(slides[(index + 1) % slides.length]), interval / 2)
    timer = setTimeout(() => select(index + 1, false), interval)
  }

  function playback (enabled) {
    playing = enabled
    toggle.dataset.playing = String(playing)
    toggle.title = playing ? toggle.dataset.pause : toggle.dataset.play
    toggle.setAttribute('aria-label', toggle.title)
    schedule()
  }

  function select (next, manual = true) {
    slides[index].inert = true
    dots[index].removeAttribute('aria-current')
    index = (next + slides.length) % slides.length
    const slide = slides[index]
    loadPhoto(slide)
    slide.inert = false
    dots[index].setAttribute('aria-current', 'true')
    const night = hero.dataset.palette === 'dusk'
    hero.dataset.view = index ? slide.dataset.story + (night ? '-night' : '') : hero.dataset.campus
    if (manual) {
      playback(false)
      announcement.textContent = dots[index].getAttribute('aria-label')
    } else {
      schedule()
    }
  }

  dots.forEach((button, i) => button.addEventListener('click', () => select(i)))
  controls.querySelector('[data-prev]').addEventListener('click', () => select(index - 1))
  controls.querySelector('[data-next]').addEventListener('click', () => select(index + 1))
  toggle.addEventListener('click', () => playback(!playing))
  controls.addEventListener('keydown', event => {
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return
    event.preventDefault()
    select(index + (event.key === 'ArrowRight' ? 1 : -1))
    if (event.target.matches('[data-slide]')) dots[index].focus()
  })

  let start
  stage.addEventListener('touchstart', event => {
    start = event.touches.length === 1 ? event.touches[0] : null
  }, { passive: true })
  stage.addEventListener('touchend', event => {
    if (!start) return
    const end = event.changedTouches[0]
    const dx = end.clientX - start.clientX
    const dy = end.clientY - start.clientY
    if (Math.abs(dx) > Math.max(50, Math.abs(dy) * 1.5)) select(index + (dx < 0 ? 1 : -1))
    start = null
  }, { passive: true })

  // Avoid changing the destination while a visitor is using a link.
  stage.querySelectorAll('.lab-actions a, .hero-read').forEach(link => {
    link.addEventListener('pointerenter', schedule)
    link.addEventListener('pointerleave', schedule)
  })
  stage.addEventListener('focusin', () => playback(false))
  motion.addEventListener('change', () => { if (motion.matches) playback(false) })
  document.addEventListener('visibilitychange', schedule)
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    schedule()
  }).observe(hero)

  controls.hidden = false
  playback(playing)
}
