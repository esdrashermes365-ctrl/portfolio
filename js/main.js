import { createPortrait } from './portrait-engine.js'
import './ui.js'
import { t, getLang } from './i18n.js'
import { content, reseaux, cv } from './data.js'
import { logos } from './logos.js'
import { initMarquee } from './marquee.js'

const $ = (q, r = document) => r.querySelector(q)
const cl = (v, a, b) => Math.min(b, Math.max(a, v))
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const RATIO = 896 / 1000
const root = document.documentElement
const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))
const pad = (n) => String(n).padStart(2, '0')
const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e }

/* ----- Contenu (reconstruit à chaque changement de langue) ----- */
let cards = [], mqCtl = null
function renderContent() {
  const c = content[getLang()]
  const svc = $('#svc'), stack = $('#stack')
  svc.textContent = ''; stack.textContent = ''
  c.services.forEach((s, i) => svc.appendChild(el('li', 'in', `<span class="n" aria-hidden="true">${pad(i + 1)}</span><div><h3>${esc(s.nom)}</h3><p class="pos">${esc(s.pos)}</p>
    <dl><div><dt>${esc(t('svc.pb'))}</dt><dd>${esc(s.pb)}</dd></div><div><dt>${esc(t('svc.what'))}</dt><dd>${esc(s.contenu)}</dd></div><div><dt>${esc(t('svc.value'))}</dt><dd>${esc(s.valeur)}</dd></div></dl>
    <a class="sl" href="#contact" data-subject="${esc(s.sujet)}">${esc(s.cta)}<span class="sr"> (${esc(s.nom)})</span></a></div>`)))
  const tl = $('#tl'); tl.textContent = ''
  c.timeline.forEach(([k, v]) => tl.appendChild(el('li', 'fi in', `<h3>${esc(k)}</h3><p>${esc(v)}</p>`)))
  const mq = $('#mq'); mq.textContent = ''
  const learning = t('skills.learning')
  for (let copy = 0; copy < 2; copy++) c.marquee.forEach(([name, tag]) => {
    const li = el('li', 'mq', `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${logos[name] || ''}"/></svg><span>${esc(name)}</span>${tag ? `<em>${esc(learning)}</em>` : ''}`)
    if (copy) li.setAttribute('aria-hidden', 'true')
    mq.appendChild(li)
  })
  mqCtl?.refresh()
  c.projects.forEach((p, i) => {
    const newtab = t('projects.newtab')
    const shot = p.image ? `<figure class="shot"><img src="${esc(p.image)}" alt="${esc(p.alt || p.nom)}" loading="lazy" decoding="async"></figure>` : ''
    const dl = [
      p.role && `<div><dt>${esc(t('projects.role'))}</dt><dd>${esc(p.role)}</dd></div>`,
      p.technos?.length && `<div><dt>${esc(t('projects.tech'))}</dt><dd><ul class="chips">${p.technos.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></dd></div>`,
      p.decisions?.length && `<div><dt>${esc(t('projects.points'))}</dt><dd><ul class="pts">${p.decisions.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></dd></div>`,
      p.limites && `<div><dt>${esc(t('projects.limits'))}</dt><dd>${esc(p.limites)}</dd></div>`,
    ].filter(Boolean).join('')
    const links = [
      p.demo && `<a href="${esc(p.demo)}" target="_blank" rel="noopener">${esc(t('projects.demo'))}<span class="sr"> (${esc(p.nom)}, ${esc(newtab)})</span></a>`,
      p.depot && `<a href="${esc(p.depot)}" target="_blank" rel="noopener">${esc(t('projects.repo'))}<span class="sr"> (${esc(p.nom)}, ${esc(newtab)})</span></a>`,
    ].filter(Boolean).join('') || `<span class="nolink">${esc(t('projects.noDemo'))}</span>`
    const card = el('article', 'card', `
      <div class="card-top"><span class="n" aria-hidden="true">${pad(i + 1)}</span><div><p class="status">${esc(p.statut)}</p><h3>${esc(p.nom)}</h3></div></div>
      <div class="card-body${p.image ? '' : ' noshot'}">${shot}
        <div class="info"><p class="sum">${esc(p.resume)}</p><dl>${dl}</dl><p class="plinks">${links}</p></div></div>`)
    card.style.setProperty('--i', i); stack.appendChild(card)
  })
  cards = [...stack.children]
  // Réseaux
  const social = $('#social'); social.textContent = ''
  Object.entries(reseaux).forEach(([k, url]) => {
    if (!url) return
    social.appendChild(el('li', '', `<a href="${esc(url)}" target="_blank" rel="noopener" aria-label="${labels[k]} (${esc(t('projects.newtab'))})"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">${svgs[k]}</svg></a>`))
  })
}
const svgs = {
  github: '<path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.7 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3" fill="currentColor" stroke="none"/>',
  linkedin: '<path d="M4 9h3.5v11H4zM5.7 4a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM10 9h3.3v1.6c.5-.9 1.7-1.9 3.5-1.9 3.5 0 4.2 2.3 4.2 5.3V20h-3.5v-5.2c0-1.3 0-2.9-1.8-2.9s-2.1 1.4-2.1 2.8V20H10z" fill="currentColor" stroke="none"/>',
}
const labels = { github: 'GitHub', linkedin: 'LinkedIn' }

/* ----- Titre ajusté à la largeur ----- */
const fit = $('#fit'), h1 = fit.parentElement
function fitTitle() {
  const box = h1.parentElement, cs = getComputedStyle(box)
  h1.style.fontSize = '100px'
  const w = box.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight)
  h1.style.fontSize = Math.floor((100 * w) / fit.getBoundingClientRect().width) + 'px'
}
fitTitle(); addEventListener('resize', fitTitle); document.fonts?.ready.then(fitTitle)

/* ----- Fondu à l'apparition ----- */
const fis = [...document.querySelectorAll('.fi')]
if (!('IntersectionObserver' in window)) fis.forEach((n) => n.classList.add('in'))
else {
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }), { rootMargin: '0px 0px -5% 0px' })
  fis.forEach((n) => io.observe(n))
}

/* ----- Avatar ----- */
const dock = $('#portrait'), hero = $('#accueil'), copy = $('#hero-copy'), main = $('main')
const CFG = {
  travel: 0.9, follow: 16,
  wide: { min: 1024, w: [190, 0.17, 260], m: [24, 0.02] },
  medium: { min: 768, w: [150, 0.2, 200], m: [16, 0.02] },
  small: { min: 0, w: [84, 0.25, 112], m: [8, 0.02] }, // téléphone : petit, en bas à droite, par-dessus le texte
}
let g = null, current = 0, raf = 0, last = 0, mainBottom = Infinity
const smooth = (t) => t * t * (3 - 2 * t)

let room = 0
function measure() {
  const vw = root.clientWidth, vh = innerHeight
  const c = vw >= CFG.wide.min ? CFG.wide : vw >= CFG.medium.min ? CFG.medium : CFG.small
  const base = hero.offsetHeight - room // hauteur de l'accueil sans la réserve pour le portrait
  const copyBottom = copy.getBoundingClientRect().bottom + scrollY
  let w0, x0
  room = 0
  // Accueil d'origine : portrait centré devant le titre
  w0 = Math.min(vw, 900, vh * 0.98); x0 = (vw - w0) / 2
  root.style.setProperty('--avatar-room', room + 'px')
  const h0 = w0 * RATIO, y0 = vw < 640 ? vh * 0.5 - h0 * 0.42 : hero.offsetHeight - h0
  g = { vh, w0, x0, y0, docked: !!c }
  if (c) {
    const wd = Math.min(w0, cl(vw * c.w[1], c.w[0], c.w[2])), margin = Math.max(c.m[0], vw * c.m[1])
    Object.assign(g, { x1: vw - wd - margin, y1: vh - wd * RATIO, s1: wd / w0 })
    root.style.setProperty('--dock-space', c === CFG.small ? '0px' : Math.round(wd + margin + 24) + 'px')
  } else root.style.setProperty('--dock-space', '0px')
  dock.style.width = w0 + 'px'
  mainBottom = main.getBoundingClientRect().bottom + scrollY
}
const progress = () => (g.docked ? cl(scrollY / (g.vh * CFG.travel), 0, 1) : 0)
function place(p) {
  let x = g.x0, y = g.y0 - (g.docked ? 0 : scrollY), s = 1
  if (g.docked) {
    const e = smooth(p); s = 1 + (g.s1 - 1) * e
    x = g.x0 + (g.x1 - g.x0) * e; y = g.y0 + (g.y1 - g.y0) * e
    y = Math.min(y, mainBottom - scrollY - g.w0 * RATIO * s) // libéré en fin de page
  }
  dock.style.transform = `translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0) scale(${s.toFixed(4)})`
}
function tickDock(now) {
  const dt = Math.min((now - last) / 1000, 0.1); last = now
  const target = progress()
  current = reduced.matches ? target : current + (target - current) * (1 - Math.exp(-CFG.follow * dt))
  if (Math.abs(target - current) < 0.0004) current = target
  place(current)
  raf = current === target ? 0 : requestAnimationFrame(tickDock)
}
const wakeDock = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(tickDock) } }

/* ----- Cartes de projets empilées (tous les écrans assez hauts) ----- */
const stack = $('#stack')
const stackMQ = matchMedia('(min-height: 520px)')
const stickyTop = (i) => 24 + i * 24
let sraf = 0
function equalize() {
  // Cartes de même hauteur : chacune recouvre entièrement la précédente
  cards.forEach((c) => { c.style.minHeight = '' })
  if (stackMQ.matches) { const h = Math.max(...cards.map((c) => c.offsetHeight)); cards.forEach((c) => { c.style.minHeight = h + 'px' }) }
}
function updateStack() {
  sraf = 0
  const on = stackMQ.matches
  stack.classList.toggle('stacking', on)
  const vh = innerHeight
  const arrive = cards.map((c, j) => (on && j ? cl((vh - c.getBoundingClientRect().top) / (vh - stickyTop(j)), 0, 1) : 0))
  cards.forEach((c, i) => {
    let k = 0; for (let j = i + 1; j < cards.length; j++) k += arrive[j]
    c.style.transform = on && !reduced.matches && k ? `scale(${(1 - 0.03 * k).toFixed(4)})` : ''
  })
}
const kick = () => { if (!sraf) sraf = requestAnimationFrame(updateStack) }

addEventListener('scroll', () => { wakeDock(); if (stackMQ.matches) kick() }, { passive: true })
function relayout() { stack.classList.toggle('stacking', stackMQ.matches); equalize(); measure(); current = progress(); place(current); updateStack() }
addEventListener('resize', relayout)
new ResizeObserver(relayout).observe(main)
relayout()
document.fonts?.ready.then(relayout)
stackMQ.addEventListener?.('change', relayout)

createPortrait($('#cv'), { base: 'avatar/', onError: () => root.classList.add('no-avatar') })

/* ----- Liens qui dépendent de la langue ----- */
const WA = 'https://wa.me/2290157175681', MAIL = 'esdrashermes365@gmail.com'
function localizeLinks() {
  $('#wa').href = WA + '?text=' + encodeURIComponent(t('wa.prefill'))
  $('#wa-sr').textContent = ' (' + t('projects.newtab') + ')'
  $('#mail').href = `mailto:${MAIL}?subject=` + encodeURIComponent(t('mail.subject'))
}

/* ----- Copier l'adresse ----- */
const status = $('#copy-status'), copyBtn = $('#copy')
copyBtn.addEventListener('click', async () => {
  const txt = $('#mail').textContent.trim()
  let msg = t('copied.msg')
  try { await navigator.clipboard.writeText(txt) }
  catch { const sel = getSelection(), r = document.createRange(); r.selectNodeContents($('#mail')); sel.removeAllRanges(); sel.addRange(r); msg = t('copy.select') }
  copyBtn.textContent = t('copied'); status.textContent = msg
  setTimeout(() => { copyBtn.textContent = t('copy'); status.textContent = '' }, 2400)
})

/* ----- Formulaire de contact ----- */
const form = $('#cform'), fstatus = $('#form-status'), sendBtn = $('#send')
const rules = {
  'f-name': [(v) => v.trim().length >= 2, 'form.err.name', 'e-name'],
  'f-email': [(v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()), 'form.err.email', 'e-email'],
  'f-sujet': [(v) => v.trim().length >= 3, 'form.err.subject', 'e-sujet'],
  'f-msg': [(v) => v.trim().length >= 10, 'form.err.message', 'e-msg'],
}
function showErrors() { // met à jour la langue des erreurs déjà affichées
  Object.entries(rules).forEach(([id, [, key, eid]]) => { const e = document.getElementById(eid); if (e.textContent) e.textContent = t(key) })
}
function validate() {
  let first = null
  for (const [id, [ok, key, eid]] of Object.entries(rules)) {
    const input = document.getElementById(id), bad = !ok(input.value)
    document.getElementById(eid).textContent = bad ? t(key) : ''
    input.setAttribute('aria-invalid', bad ? 'true' : 'false')
    if (bad && !first) first = input
  }
  first?.focus()
  return !first
}
Object.entries(rules).forEach(([id, [ok, , eid]]) => document.getElementById(id).addEventListener('input', (e) => {
  if (e.target.getAttribute('aria-invalid') === 'true' && ok(e.target.value)) { e.target.setAttribute('aria-invalid', 'false'); document.getElementById(eid).textContent = '' }
}))
let statusKey = ''
const say = (key, bad = false) => { statusKey = key; fstatus.textContent = key ? t(key) : ''; fstatus.classList.toggle('bad', bad) }
form.addEventListener('submit', async (e) => {
  e.preventDefault()
  say('')
  if (!validate()) return
  const data = new FormData(form)
  if (data.get('_gotcha')) return // robot : on ignore sans rien dire
  const endpoint = form.dataset.endpoint
  if (endpoint) {
    sendBtn.disabled = true; say('form.sending')
    try {
      data.set('_subject', 'Portfolio : ' + data.get('objet')) // objet du mail reçu
      const r = await fetch(endpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
      if (!r.ok) throw new Error(String(r.status))
      form.hidden = true; $('#done').hidden = false; $('#done h3').focus()
      form.reset(); say('')
    } catch { say('form.failed', true) }
    finally { sendBtn.disabled = false }
  } else {
    // Sans service d'envoi configuré : le message s'ouvre prêt à partir dans WhatsApp
    const m = `${t('wa.intro')} ${data.get('nom')}.\n${t('wa.subject')} : ${data.get('objet')}\n\n${data.get('message')}\n\n${t('wa.mail')} : ${data.get('email')}` + (data.get('telephone') ? `\n${t('wa.phone')} : ${data.get('telephone')}` : '')
    window.open(WA + '?text=' + encodeURIComponent(m), '_blank', 'noopener')
    say('form.whatsapp')
  }
})
$('#again').addEventListener('click', () => { $('#done').hidden = true; form.hidden = false; $('#f-name').focus() })

/* ----- Changement de langue : on reconstruit ce qui dépend du texte ----- */
function onLang() {
  renderContent(); localizeLinks(); showErrors()
  if (statusKey) say(statusKey, fstatus.classList.contains('bad'))
  copyBtn.textContent = t('copy')
  mqCtl?.syncLabel()
  fitTitle(); relayout()
}
document.addEventListener('langchange', onLang)

/* Bouton d'une prestation : l'objet du formulaire est prérempli */
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[data-subject]')
  if (!a || !a.dataset.subject) return
  const f = $('#f-sujet'); f.value = a.dataset.subject
  f.setAttribute('aria-invalid', 'false'); $('#e-sujet').textContent = ''
})

/* CV : le bouton n'apparaît que si un fichier est indiqué dans data.js */
const cvLink = $('#cv-link')
if (cv) { cvLink.href = cv; cvLink.hidden = false } else cvLink.remove()

mqCtl = initMarquee($('#marquee'), $('#mq-toggle'))
renderContent(); localizeLinks(); relayout()
