/* Éléments communs à toutes les pages : thème clair/sombre, langue FR/EN, barre de navigation fixe. */
import { t, applyLang, initialLang } from './i18n.js'

const $ = (q, r = document) => r.querySelector(q)
const root = document.documentElement

/* ----- Thème : sombre par défaut, choix mémorisé ----- */
const themeBtn = $('#theme-btn')
const themeMeta = document.querySelector('meta[name="theme-color"]')
const isLight = () => root.getAttribute('data-theme') === 'light'
function syncThemeUi() {
  if (themeBtn) {
    themeBtn.setAttribute('aria-label', t(isLight() ? 'theme.toDark' : 'theme.toLight'))
    themeBtn.setAttribute('aria-pressed', String(isLight()))
  }
  if (themeMeta) themeMeta.content = isLight() ? '#f4f6f8' : '#0c0c0c'
}
themeBtn?.addEventListener('click', () => {
  root.classList.add('theme-anim') // transition douce, seulement pendant le changement
  if (isLight()) root.removeAttribute('data-theme'); else root.setAttribute('data-theme', 'light')
  try { localStorage.setItem('theme', isLight() ? 'light' : 'dark') } catch {}
  syncThemeUi()
  document.dispatchEvent(new CustomEvent('themechange', { detail: isLight() ? 'light' : 'dark' }))
  setTimeout(() => root.classList.remove('theme-anim'), 450)
})

/* ----- Langue ----- */
document.querySelectorAll('[data-lang]').forEach((b) => b.addEventListener('click', () => applyLang(b.dataset.lang)))
document.addEventListener('langchange', () => { syncThemeUi(); syncMenuLabel() })

/* ----- Barre de navigation ----- */
const header = $('.site-header'), menu = $('#menu'), menuBtn = $('#menu-btn')
function syncMenuLabel() {
  if (!menuBtn) return
  const open = menuBtn.getAttribute('aria-expanded') === 'true'
  menuBtn.setAttribute('aria-label', t(open ? 'nav.close' : 'nav.open'))
}
function setMenu(open) {
  if (!menu || !menuBtn) return
  menu.classList.toggle('open', open)
  menuBtn.setAttribute('aria-expanded', String(open))
  syncMenuLabel()
}
menuBtn?.addEventListener('click', () => setMenu(!menu.classList.contains('open')))
menu?.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false) })
addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu?.classList.contains('open')) { setMenu(false); menuBtn.focus() } })
document.addEventListener('click', (e) => { if (menu?.classList.contains('open') && !e.target.closest('.site-header')) setMenu(false) })
addEventListener('resize', () => { if (innerWidth >= 768) setMenu(false) })

/* Fond de la barre : transparent tout en haut, opaque ensuite */
const onScroll = () => header?.classList.toggle('scrolled', scrollY > 8)
addEventListener('scroll', onScroll, { passive: true }); onScroll()

/* Lien actif : la section qui occupe le milieu de l'écran */
const links = [...document.querySelectorAll('#menu a[href^="#"]')]
const targets = links.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean)
if (targets.length && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver((es) => {
    es.forEach((e) => {
      if (!e.isIntersecting) return
      links.forEach((a) => { const on = a.getAttribute('href') === '#' + e.target.id; a.classList.toggle('active', on); if (on) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current') })
    })
    if (scrollY < innerHeight * 0.3) links.forEach((a) => { a.classList.remove('active'); a.removeAttribute('aria-current') })
  }, { rootMargin: '-45% 0px -50% 0px' })
  targets.forEach((s) => io.observe(s))
  addEventListener('scroll', () => { if (scrollY < innerHeight * 0.3) links.forEach((a) => { a.classList.remove('active'); a.removeAttribute('aria-current') }) }, { passive: true })
}

/* Démarrage */
applyLang(initialLang(), false)
syncThemeUi()
