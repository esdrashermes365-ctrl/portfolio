/* Bandeau qui défile seul. Il reste un conteneur que l'on peut faire glisser au doigt ou à la molette.
   Il s'arrête : au survol, au focus clavier, pendant un toucher, onglet caché, bandeau hors écran, bouton pause, mouvement réduit. */
import { t } from './i18n.js'

export function initMarquee(box, toggle) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const SPEED = 38 // pixels par seconde
  let pos = 0, half = 0, last = 0, raf = 0
  let hover = false, focus = false, touch = false, paused = false, visible = true, touchTimer = 0

  const running = () => !reduced.matches && !hover && !focus && !touch && !paused && visible && !document.hidden
  const refresh = () => { const tr = box.firstElementChild; half = tr ? tr.scrollWidth / 2 : 0 }
  function tick(now) {
    raf = 0
    const dt = Math.min((now - last) / 1000, 0.1); last = now
    if (running() && half > 0) {
      if (Math.abs(box.scrollLeft - pos) > 1.5) pos = box.scrollLeft // l'utilisateur a déplacé le bandeau
      pos += SPEED * dt
      if (pos >= half) pos -= half
      box.scrollLeft = pos
    }
    if (running()) raf = requestAnimationFrame(tick)
  }
  const wake = () => { if (!raf && running()) { last = performance.now(); pos = box.scrollLeft; raf = requestAnimationFrame(tick) } }

  // Boucle sans rupture dans les deux sens (glisser vers la gauche ou vers la droite)
  box.addEventListener('scroll', () => {
    if (!half) return
    if (box.scrollLeft >= half) box.scrollLeft -= half
    else if (box.scrollLeft <= 0) box.scrollLeft += half
  }, { passive: true })

  box.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') { hover = true } })
  box.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') { hover = false; wake() } })
  box.addEventListener('focusin', () => { focus = true })
  box.addEventListener('focusout', () => { focus = false; wake() })
  box.addEventListener('touchstart', () => { touch = true; clearTimeout(touchTimer) }, { passive: true })
  const endTouch = () => { clearTimeout(touchTimer); touchTimer = setTimeout(() => { touch = false; pos = box.scrollLeft; wake() }, 1800) }
  box.addEventListener('touchend', endTouch, { passive: true })
  box.addEventListener('touchcancel', endTouch, { passive: true })

  if ('IntersectionObserver' in window) new IntersectionObserver((es) => { visible = es[0].isIntersecting; wake() }).observe(box)
  document.addEventListener('visibilitychange', wake)
  reduced.addEventListener?.('change', wake)
  addEventListener('resize', refresh)

  toggle?.addEventListener('click', () => {
    paused = !paused
    toggle.setAttribute('aria-pressed', String(paused))
    toggle.textContent = t(paused ? 'skills.play' : 'skills.pause')
    wake()
  })
  return { refresh: () => { refresh(); if (half && box.scrollLeft === 0) box.scrollLeft = 1; wake() }, syncLabel: () => { if (toggle) toggle.textContent = t(paused ? 'skills.play' : 'skills.pause') } }
}
