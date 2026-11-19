/**
 * Portrait animé : cinq couches (corps, tête, sourcils, iris, paupières) qui réagissent
 * au curseur et vivent par elles-mêmes quand personne ne le bouge.
 * Canvas 2D uniquement, aucune dépendance.
 *
 *   const portrait = createPortrait(canvasElement, { dim: 0.3 })
 *   portrait.set('dim', 0.2)      // changer un réglage à chaud
 *   portrait.destroy()            // retirer les écouteurs
 *
 * Tous les réglages sont dans DEFAULTS, juste en dessous.
 */

export const DEFAULTS = {
  // Dossier des couches : body, head, brows, eyes, lids (.webp) et layout.json (tailles, positions, pivot du cou).
  base: 'avatar/',

  // ---- Suivi du curseur ----
  headShift: [11, 6], // décalage maximal de la tête, en pixels de couche : [horizontal, vertical]
  bodyShift: [4, 2.5],
  headTilt: 2.2, // inclinaison maximale, en degrés
  eyeShift: [7, 4], // décalage des iris dans l'oeil, en plus de celui de la tête (limité par l'ouverture des paupières)
  trackStrength: 0.85, // part du mouvement du curseur répercutée sur la tête (0 à 1)
  headSmooth: 0.7, // secondes pour rejoindre la cible : plus grand = plus lent
  eyeSmooth: 0.16, // le regard est plus rapide que la tête

  // ---- Vie au repos ----
  idleHead: [3.5, 2], // amplitude de la dérive de la tête, en pixels de couche
  idleTilt: 1.1, // degrés
  idleEvery: [2.2, 5.5], // intervalle (secondes) entre deux nouvelles positions de repos
  breath: 1.7, // amplitude de la respiration, en pixels de couche
  breathPeriod: [4.2, 5.6], // durée (secondes) d'une respiration, tirée au hasard à chaque cycle
  gazeEvery: [1.4, 4.2], // intervalle (secondes) entre deux petits déplacements du regard
  gazeJump: 0.4, // amplitude de ces déplacements (0 à 1)

  // ---- Clignements ----
  blinkEvery: [2.4, 6.2], // intervalle (secondes) entre deux clignements
  blinkRate: 1, // multiplicateur de fréquence : 2 = deux fois plus souvent
  doubleBlink: 0.14, // probabilité d'un double clignement
  blinkTimes: [0.07, 0.04, 0.13], // fermeture, pause, ouverture, en secondes
  lidDroop: 0.07, // paupière un peu plus basse quand le regard descend (0 = désactivé)
  browRaise: 0.5, // amplitude des micro-mouvements de sourcils (0 = désactivé)

  // ---- Lumière et fond ----
  dim: 0.3, // assombrissement du portrait au repos (0 = aucun, 1 = noir)
  spotlight: 0.85, // part de cet assombrissement retirée sous le curseur
  spotRadius: 0.42, // rayon de la zone éclairée, en fraction de la hauteur du cadre
  glowIntensity: 0.12, // lueur chaude très légère sous le curseur
  backdropGlow: 0.13, // éclaircissement du fond autour du curseur
  backdropRadius: 0.8, // rayon de cet éclaircissement, en fraction de la hauteur du cadre
  backdropColor: '150,172,205',
  reach: 0.45, // distance au portrait, en fraction de sa hauteur, à partir de laquelle la lumière apparaît
  lightSmooth: 0.4, // secondes pour apparaître ou disparaître
  halo: '34,184,232', // halo cyan derrière la tête : désactivé par défaut (aucune lueur au repos)
  haloOpacity: 0,
  showDot: false, // petit point lumineux sur le curseur (désactivé par défaut)

  // ---- Rappels (facultatifs) ----
  onFrame: null, // ({ presence, x, y }) à chaque image : permet d'éclairer le fond de la page, hors du canvas
  onReady: null, // appelé quand les couches sont chargées
  onError: null, // appelé avec l'erreur si le chargement échoue
}

const clamp = (v, a, b) => Math.min(b, Math.max(a, v))
const smoothstep = (a, b, v) => {
  const t = clamp((v - a) / (b - a), 0, 1)
  return t * t * (3 - 2 * t)
}
const rand = (a, b) => a + Math.random() * (b - a)
// Loi triangulaire entre -1 et 1 : les valeurs proches de 0 sont plus fréquentes, donc peu de grands écarts.
const tri = () => Math.random() + Math.random() - 1

/**
 * Ressort critiquement amorti : accélération et décélération douces, jamais de dépassement brusque,
 * et un résultat indépendant du nombre d'images par seconde.
 */
class Spring {
  constructor(value = 0) {
    this.value = value
    this.velocity = 0
  }
  step(target, dt, smoothTime) {
    const omega = 2 / Math.max(0.0001, smoothTime)
    const x = omega * dt
    const decay = 1 / (1 + x + 0.48 * x * x + 0.235 * x * x * x)
    const change = this.value - target
    const temp = (this.velocity + omega * change) * dt
    this.velocity = (this.velocity - omega * temp) * decay
    this.value = target + (change + temp) * decay
    return this.value
  }
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.decoding = 'async'
    img.onload = () => resolve(img)
    img.onerror = () => reject(new Error(`Image introuvable : ${src}`))
    img.src = src
  })
}

export function createPortrait(canvas, userOptions = {}) {
  const opt = { ...DEFAULTS, ...userOptions }
  let layout = null
  const ctx = canvas.getContext('2d')
  const mk = () => document.createElement('canvas')
  const fig = mk() // silhouette assemblée
  const shade = mk() // assombrissement, percé d'un trou sous le curseur
  const glow = mk() // lueur chaude, limitée à la silhouette
  const back = mk() // fond : halo et éclaircissement autour du curseur
  const strip = mk() // iris, découpés par l'ouverture des paupières
  const lidc = mk() // paupières, découvertes de haut en bas pendant un clignement
  const fctx = fig.getContext('2d')
  const sctx = shade.getContext('2d')
  const gctx = glow.getContext('2d')
  const bctx = back.getContext('2d')
  const stx = strip.getContext('2d')
  const lctx = lidc.getContext('2d')

  // ---------- Entrées ----------
  const pointer = { x: 0, y: 0, present: false }
  const onMove = (e) => {
    pointer.x = e.clientX
    pointer.y = e.clientY
    pointer.present = true
  }
  const onLeave = () => {
    pointer.present = false
  }
  const onUp = (e) => {
    if (e.pointerType === 'touch') pointer.present = false
  }
  const root = document.documentElement
  window.addEventListener('pointermove', onMove, { passive: true })
  window.addEventListener('pointerdown', onMove, { passive: true })
  window.addEventListener('pointerup', onUp, { passive: true })
  window.addEventListener('pointercancel', onLeave, { passive: true })
  window.addEventListener('blur', onLeave)
  root.addEventListener('mouseleave', onLeave)

  const motion = window.matchMedia('(prefers-reduced-motion: reduce)')

  // ---------- État de l'animation ----------
  const S = {
    headX: new Spring(),
    headY: new Spring(),
    roll: new Spring(),
    eyeX: new Spring(),
    eyeY: new Spring(),
    attn: new Spring(),
    presence: new Spring(),
    lightX: new Spring(),
    lightY: new Spring(),
    brow: new Spring(),
  }
  const idle = { t: 0, next: rand(0.8, 2), x: 0, y: 0, roll: 0, brow: 0 }
  const gaze = { t: 0, next: rand(0.8, 2), x: 0, y: 0 }
  const breath = { phase: rand(0, Math.PI * 2), period: rand(...opt.breathPeriod) }
  const blink = { wait: rand(...opt.blinkEvery) / opt.blinkRate, t: -1, again: false, p: 0 }
  const pose = { hx: 0, hy: 0, roll: 0, ex: 0, ey: 0, breath: 0, blink: 0, brow: 0, presence: 0, lx: 0, ly: 0 }

  function startBlink(delay = 0) {
    if (blink.t >= 0) return
    blink.t = -delay
    blink.again = Math.random() < opt.doubleBlink
  }

  function updateBlink(dt) {
    const [close, hold, open] = opt.blinkTimes
    if (blink.t === -1 && blink.wait > 0) {
      // Attente avant le prochain clignement.
      blink.wait -= dt
      if (blink.wait <= 0) startBlink()
      return
    }
    if (blink.t < 0 && blink.t !== -1) {
      // Petit délai avant un clignement déclenché par un mouvement du regard.
      blink.t += dt
      if (blink.t >= 0) blink.t = 0
      return
    }
    if (blink.t < 0) return
    blink.t += dt
    const t = blink.t
    if (t < close) blink.p = (t / close) ** 2
    else if (t < close + hold) blink.p = 1
    else if (t < close + hold + open) blink.p = 1 - (1 - (1 - (t - close - hold) / open) ** 2)
    else {
      blink.p = 0
      if (blink.again) {
        blink.again = false
        blink.t = -0.11 // second clignement presque aussitôt
      } else {
        blink.t = -1
        blink.wait = rand(...opt.blinkEvery) / opt.blinkRate
      }
    }
  }

  function update(dt) {
    const reduced = motion.matches
    const rect = canvas.getBoundingClientRect()
    const tracking = pointer.present && !reduced && rect.width > 0

    // Position du curseur dans le cadre, de -1 à 1, et proximité du portrait.
    let cx = 0
    let cy = 0
    let near = 0
    if (tracking) {
      const nx = ((pointer.x - rect.left) / rect.width) * 2 - 1
      const ny = -(((pointer.y - rect.top) / rect.height) * 2 - 1)
      cx = clamp(nx, -1, 1)
      cy = clamp(ny, -1, 1)
      const dx = Math.max(rect.left - pointer.x, 0, pointer.x - rect.right)
      const dy = Math.max(rect.top - pointer.y, 0, pointer.y - rect.bottom)
      near = 1 - smoothstep(0, opt.reach, Math.hypot(dx, dy) / rect.height)
      pose.lxTarget = clamp(nx, -1.25, 1.25)
      pose.lyTarget = clamp(ny, -1.25, 1.25)
    }

    // Lumière : apparaît et disparaît en douceur selon la proximité, et vaut zéro quand le curseur est absent.
    pose.presence = clamp(S.presence.step(tracking ? near : 0, dt, opt.lightSmooth), 0, 1)
    pose.lx = S.lightX.step(pose.lxTarget ?? 0, dt, 0.12)
    pose.ly = S.lightY.step(pose.lyTarget ?? 0, dt, 0.12)

    const attn = clamp(S.attn.step(tracking ? opt.trackStrength : 0, dt, 0.7), 0, 1)

    if (!reduced) {
      // Nouvelle position de repos, tirée au hasard, à intervalle variable.
      idle.t += dt
      if (idle.t >= idle.next) {
        const k = rand(0.35, 1)
        idle.t = 0
        idle.next = rand(...opt.idleEvery)
        idle.x = tri() * k
        idle.y = tri() * k * 0.8
        idle.roll = tri() * k
        idle.brow = Math.random() < 0.3 ? rand(0.4, 1) : 0
      }
      // Petit déplacement du regard, parfois accompagné d'un clignement.
      gaze.t += dt
      if (gaze.t >= gaze.next) {
        const jx = tri()
        const jy = tri() * 0.6
        const size = Math.hypot(jx - gaze.x / (opt.gazeJump || 1), jy - gaze.y / (opt.gazeJump || 1))
        gaze.t = 0
        gaze.next = rand(...opt.gazeEvery)
        gaze.x = jx * opt.gazeJump
        gaze.y = jy * opt.gazeJump
        if (size > 0.7 && Math.random() < 0.4) startBlink(0.04)
      }
      breath.phase += (dt / breath.period) * Math.PI * 2
      if (breath.phase >= Math.PI * 2) {
        breath.phase -= Math.PI * 2
        breath.period = rand(...opt.breathPeriod)
      }
      updateBlink(dt)
    } else {
      blink.p = 0
    }

    // Tête : le curseur oriente, la dérive de repos continue en sourdine.
    const wIdle = 1 - 0.65 * attn
    const idleX = (idle.x * opt.idleHead[0]) / opt.headShift[0]
    const idleY = (idle.y * opt.idleHead[1]) / opt.headShift[1]
    pose.hx = clamp(S.headX.step(attn * cx + idleX * wIdle, dt, opt.headSmooth), -1.1, 1.1)
    pose.hy = clamp(S.headY.step(attn * cy + idleY * wIdle, dt, opt.headSmooth * 1.25), -1.1, 1.1)
    pose.roll = S.roll.step(attn * cx * opt.headTilt + idle.roll * opt.idleTilt * wIdle, dt, opt.headSmooth * 1.5)

    // Regard : plus rapide que la tête, avec ses propres déplacements.
    const gx = attn * (cx * 0.9 + gaze.x * 0.3) + (1 - attn) * gaze.x
    const gy = attn * (cy * 0.9 + gaze.y * 0.3) + (1 - attn) * gaze.y
    pose.ex = clamp(S.eyeX.step(gx, dt, opt.eyeSmooth), -1, 1)
    pose.ey = clamp(S.eyeY.step(gy, dt, opt.eyeSmooth), -1, 1)

    pose.brow = S.brow.step(reduced ? 0 : idle.brow, dt, 0.5)
    pose.breath = reduced ? 0 : Math.sin(breath.phase) * opt.breath
    pose.blink = blink.p
  }

  // ---------- Dessin ----------
  let images = null
  // Plafond de définition : plus bas sur écran tactile, et réduit encore si l'appareil peine (voir la boucle)
  let dprCap = window.matchMedia('(pointer: coarse)').matches ? 1.25 : 1.5
  let slowFrames = 0
  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, dprCap)
    const w = Math.max(1, Math.round(canvas.clientWidth * dpr))
    const h = Math.max(1, Math.round(canvas.clientHeight * dpr))
    for (const c of [canvas, fig, shade, glow, back]) {
      if (c.width !== w) c.width = w
      if (c.height !== h) c.height = h
    }
  }
  const resizeObserver = new ResizeObserver(resize)
  resizeObserver.observe(canvas)
  resize()

  let visible = true
  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
  })
  io.observe(canvas)

  /**
   * Yeux et sourcils, dans le repère de la tête.
   * 1. Les iris sont dessinés dans une bande, puis découpés par l'ouverture réelle des paupières :
   *    ils ne dépassent jamais sur la peau, même en regardant sur le côté.
   * 2. Pendant un clignement, la peau de la paupière descend de haut en bas, avec un trait de cils au bord.
   */
  function drawFace(f, scale) {
    const P = layout.parts
    const es = layout.eyeStrip
    const sw = Math.max(1, Math.ceil(es[2] * scale))
    const sh = Math.max(1, Math.ceil(es[3] * scale))
    if (strip.width !== sw || strip.height !== sh) {
      strip.width = lidc.width = sw
      strip.height = lidc.height = sh
    }
    const fx = sw / es[2]
    const fy = sh / es[3]
    const ex = clamp(pose.ex, -1, 1) * opt.eyeShift[0]
    const ey = clamp(pose.ey, -1, 1) * opt.eyeShift[1]

    stx.setTransform(fx, 0, 0, fy, -es[0] * fx, -es[1] * fy)
    stx.globalCompositeOperation = 'source-over'
    stx.clearRect(es[0], es[1], es[2], es[3])
    stx.drawImage(images.eyes, P.eyes.x + ex, P.eyes.y - ey)
    stx.globalCompositeOperation = 'destination-in'
    stx.drawImage(images.lids, P.lids.x, P.lids.y)
    stx.globalCompositeOperation = 'source-over'
    f.drawImage(strip, es[0], es[1], es[2], es[3])

    const droop = opt.lidDroop * clamp(-pose.ey, 0, 1)
    const cover = Math.max(pose.blink, droop)
    if (cover > 0.003) {
      const [y0, y1] = layout.openY
      const edge = y0 - 1 + cover * (y1 - y0 + 2)
      const p = clamp((edge - es[1]) / es[3], 0, 1)
      lctx.setTransform(fx, 0, 0, fy, -es[0] * fx, -es[1] * fy)
      lctx.globalCompositeOperation = 'source-over'
      lctx.clearRect(es[0], es[1], es[2], es[3])
      lctx.drawImage(images.lids, P.lids.x, P.lids.y)
      lctx.globalCompositeOperation = 'destination-in'
      const g = lctx.createLinearGradient(0, es[1], 0, es[1] + es[3])
      g.addColorStop(0, 'rgba(0,0,0,1)')
      g.addColorStop(p, 'rgba(0,0,0,1)')
      g.addColorStop(Math.min(1, p + 1.2 / es[3]), 'rgba(0,0,0,0)')
      lctx.fillStyle = g
      lctx.fillRect(es[0], es[1], es[2], es[3])
      // Trait de cils sur le bord de la paupière.
      lctx.globalCompositeOperation = 'source-atop'
      lctx.fillStyle = 'rgba(24,13,10,0.85)'
      lctx.fillRect(es[0], edge - 1.6, es[2], 2)
      lctx.globalCompositeOperation = 'source-over'
      f.drawImage(lidc, es[0], es[1], es[2], es[3])
    }

    const browY = -(pose.brow * 1.3 + Math.max(0, pose.ey) * 1.0) * opt.browRaise + pose.blink * 0.5
    f.drawImage(images.brows, P.brows.x, P.brows.y + browY)
  }

  function draw() {
    const cw = canvas.width
    const ch = canvas.height
    const [lw, lh] = opt.size
    const scale = Math.min(cw / lw, ch / lh)
    const ox = (cw - lw * scale) / 2
    const oy = ch - lh * scale
    const reduced = motion.matches
    const dim = reduced ? Math.min(opt.dim, 0.2) : opt.dim
    const presence = pose.presence
    const lightX = ((pose.lx + 1) / 2) * cw
    const lightY = ((1 - pose.ly) / 2) * ch

    // 1. Silhouette : corps, tête, regard, paupières.
    fctx.globalCompositeOperation = 'source-over'
    fctx.clearRect(0, 0, cw, ch)
    fctx.save()
    fctx.setTransform(scale, 0, 0, scale, ox, oy)

    fctx.save()
    fctx.translate(pose.hx * opt.bodyShift[0], -pose.hy * opt.bodyShift[1] + pose.breath)
    fctx.drawImage(images.body, 0, 0)
    fctx.restore()

    const [px, py] = opt.pivot
    fctx.save()
    fctx.translate(pose.hx * opt.headShift[0], -pose.hy * opt.headShift[1] + pose.breath * 0.7)
    fctx.translate(px, py)
    fctx.rotate((pose.roll * Math.PI) / 180)
    fctx.translate(-px, -py)
    fctx.drawImage(images.head, 0, 0)
    drawFace(fctx, scale)
    fctx.restore()
    fctx.restore()

    // 2. Assombrissement de base, retiré en partie sous le curseur : on révèle les vraies couleurs
    //    au lieu d'ajouter du blanc, ce qui évite toute zone brûlée.
    sctx.globalCompositeOperation = 'source-over'
    sctx.clearRect(0, 0, cw, ch)
    if (dim > 0) {
      sctx.fillStyle = `rgba(5,7,12,${dim})`
      sctx.fillRect(0, 0, cw, ch)
      if (presence > 0.003) {
        const r = opt.spotRadius * ch
        const hole = sctx.createRadialGradient(lightX, lightY, 0, lightX, lightY, r)
        const a = opt.spotlight * presence
        hole.addColorStop(0, `rgba(0,0,0,${a})`)
        hole.addColorStop(0.5, `rgba(0,0,0,${a * 0.6})`)
        hole.addColorStop(1, 'rgba(0,0,0,0)')
        sctx.globalCompositeOperation = 'destination-out'
        sctx.fillStyle = hole
        sctx.fillRect(0, 0, cw, ch)
        sctx.globalCompositeOperation = 'source-over'
      }
      fctx.globalCompositeOperation = 'source-atop'
      fctx.drawImage(shade, 0, 0)
      fctx.globalCompositeOperation = 'source-over'
    }

    // 3. Lueur chaude très légère, uniquement quand le curseur est près.
    gctx.globalCompositeOperation = 'source-over'
    gctx.clearRect(0, 0, cw, ch)
    const glowAlpha = opt.glowIntensity * presence
    if (glowAlpha > 0.002) {
      const r = opt.spotRadius * ch * 0.8
      const g = gctx.createRadialGradient(lightX, lightY, 0, lightX, lightY, r)
      g.addColorStop(0, `rgba(255,236,220,${glowAlpha})`)
      g.addColorStop(1, 'rgba(255,236,220,0)')
      gctx.fillStyle = g
      gctx.fillRect(0, 0, cw, ch)
      gctx.globalCompositeOperation = 'destination-in'
      gctx.drawImage(fig, 0, 0)
    }

    // 4. Fond : halo permanent très faible, éclaircissement autour du curseur selon la proximité.
    bctx.globalCompositeOperation = 'source-over'
    bctx.clearRect(0, 0, cw, ch)
    if (opt.haloOpacity > 0) {
      const hx = cw / 2 - pose.hx * cw * 0.02
      const hy = oy + 330 * scale
      const halo = bctx.createRadialGradient(hx, hy, 0, hx, hy, ch * 0.62)
      halo.addColorStop(0, `rgba(${opt.halo},${opt.haloOpacity})`)
      halo.addColorStop(1, `rgba(${opt.halo},0)`)
      bctx.fillStyle = halo
      bctx.fillRect(0, 0, cw, ch)
    }
    const backAlpha = opt.backdropGlow * presence
    if (backAlpha > 0.002) {
      const r = opt.backdropRadius * ch
      const b = bctx.createRadialGradient(lightX, lightY, 0, lightX, lightY, r)
      b.addColorStop(0, `rgba(${opt.backdropColor},${backAlpha})`)
      b.addColorStop(0.55, `rgba(${opt.backdropColor},${backAlpha * 0.35})`)
      b.addColorStop(1, `rgba(${opt.backdropColor},0)`)
      bctx.fillStyle = b
      bctx.fillRect(0, 0, cw, ch)
    }
    // Fondu vers les bords du cadre : aucune arête visible, même quand le curseur est contre un bord.
    bctx.save()
    bctx.globalCompositeOperation = 'destination-in'
    bctx.translate(cw / 2, ch / 2)
    bctx.scale(cw / 2, ch / 2)
    const mask = bctx.createRadialGradient(0, 0, 0, 0, 0, 1)
    mask.addColorStop(0, 'rgba(0,0,0,1)')
    mask.addColorStop(0.6, 'rgba(0,0,0,1)')
    mask.addColorStop(1, 'rgba(0,0,0,0)')
    bctx.fillStyle = mask
    bctx.fillRect(-1, -1, 2, 2)
    bctx.restore()

    // 5. Assemblage final.
    ctx.globalCompositeOperation = 'source-over'
    ctx.clearRect(0, 0, cw, ch)
    ctx.drawImage(back, 0, 0)
    ctx.drawImage(fig, 0, 0)
    if (glowAlpha > 0.002) {
      ctx.globalCompositeOperation = 'screen'
      ctx.drawImage(glow, 0, 0)
      ctx.globalCompositeOperation = 'source-over'
    }
    if (opt.showDot && presence > 0.01) {
      const r = ch * 0.035
      const d = ctx.createRadialGradient(lightX, lightY, 0, lightX, lightY, r)
      d.addColorStop(0, `rgba(255,255,255,${0.9 * presence})`)
      d.addColorStop(1, 'rgba(255,255,255,0)')
      ctx.fillStyle = d
      ctx.fillRect(lightX - r, lightY - r, r * 2, r * 2)
    }
  }

  // ---------- Boucle ----------
  let raf = 0
  let destroyed = false
  let previous = performance.now()
  function frame(now) {
    if (destroyed) return
    const dt = Math.min((now - previous) / 1000, 0.1)
    previous = now
    // Appareil lent : trop d'images au-delà de 40 ms d'affilée, on baisse la définition une fois pour toutes
    if (visible && images && dt > 0.04 && dprCap > 1) {
      if (++slowFrames > 20) { dprCap = 1; slowFrames = 0; resize() }
    } else slowFrames = Math.max(0, slowFrames - 1)
    if (visible && images) {
      update(dt)
      draw()
      if (opt.onFrame) opt.onFrame({ presence: pose.presence, x: pointer.x, y: pointer.y })
    }
    raf = requestAnimationFrame(frame)
  }

  fetch(`${opt.base}layout.json`)
    .then((r) => {
      if (!r.ok) throw new Error(`layout.json introuvable dans ${opt.base}`)
      return r.json()
    })
    .then(async (L) => {
      const names = Object.keys(L.parts)
      const list = await Promise.all(names.map((n) => loadImage(opt.base + L.parts[n].src.split('/').pop())))
      images = Object.fromEntries(names.map((n, i) => [n, list[i]]))
      layout = L
      opt.size = userOptions.size || L.size
      opt.pivot = userOptions.pivot || L.pivot
      canvas.dataset.ready = 'true'
      if (opt.onReady) opt.onReady()
    })
    .catch((err) => {
      canvas.dataset.error = err.message
      console.warn('[portrait]', err.message)
      if (opt.onError) opt.onError(err)
    })
  raf = requestAnimationFrame(frame)

  return {
    set(key, value) {
      opt[key] = value
    },
    /** Déclenche un clignement tout de suite. */
    blinkNow() {
      blink.wait = 0
      startBlink()
    },
    /** Valeurs courantes de l'animation, pour les tests. */
    debug() {
      return { ...pose, attention: S.attn.value }
    },
    destroy() {
      destroyed = true
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onMove)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointercancel', onLeave)
      window.removeEventListener('blur', onLeave)
      root.removeEventListener('mouseleave', onLeave)
      resizeObserver.disconnect()
      io.disconnect()
    },
  }
}
