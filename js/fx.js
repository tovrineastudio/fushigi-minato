// Lightweight tactile particle & celebration FX engine for tovemiru-02.
// Compositor-only transform/opacity animations, strictly respecting prefers-reduced-motion & state.still.

function motionAllowed() {
 if (typeof document === 'undefined') return false
 if (document.body?.classList.contains('still')) return false
 if (typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches) return false
 return true
}

function fxHost() {
 return document.querySelector('#stage-fx') || document.querySelector('main')
}

function spawnParticle(host, x, y, dx, dy, cls, color, size, delay = 0) {
 const el = document.createElement('span')
 el.className = 'fx-dot ' + cls
 el.setAttribute('aria-hidden', 'true')
 el.style.cssText =
  `left:${x}px;top:${y}px;--dx:${dx}px;--dy:${dy}px;--fx-c:${color};--fx-s:${size}px;animation-delay:${delay}ms`
 host.appendChild(el)
 setTimeout(() => el.remove(), 950 + delay)
}

export function burstAt(target, kind = 'sparkle') {
 if (!motionAllowed()) return
 const host = fxHost()
 if (!host) return
 const hostRect = host.getBoundingClientRect()
 const rect = target?.getBoundingClientRect?.()
 const cx = rect ? rect.left - hostRect.left + rect.width / 2 : hostRect.width / 2
 const cy = rect ? rect.top - hostRect.top + rect.height * 0.45 : hostRect.height * 0.45

 if (kind === 'bell') {
  for (let i = 0; i < 2; i++) {
   const ring = document.createElement('span')
   ring.className = 'fx-ring'
   ring.setAttribute('aria-hidden', 'true')
   ring.style.cssText = `left:${cx}px;top:${cy}px;animation-delay:${i * 140}ms`
   host.appendChild(ring)
   setTimeout(() => ring.remove(), 900)
  }
  const palette = ['#ffd45a', '#fff6cc', '#ffae42']
  for (let i = 0; i < 6; i++) {
   const a = (Math.PI * 2 * i) / 6 - 0.3
   spawnParticle(host, cx, cy, Math.cos(a) * 44, Math.sin(a) * 38, 'fx-star', palette[i % palette.length], 10, i * 25)
  }
  return
 }

 if (kind === 'flour') {
  for (let i = 0; i < 7; i++) {
   const dx = (i - 3) * 14 + (i % 2 ? 6 : -6)
   const dy = -26 - (i % 3) * 14
   spawnParticle(host, cx, cy, dx, dy, 'fx-puff', '#fffbe6', 14 + (i % 3) * 6, i * 35)
  }
  return
 }

 if (kind === 'water') {
  const palette = ['#6fd5de', '#a8edf2', '#ffffff']
  for (let i = 0; i < 7; i++) {
   const a = -Math.PI * 0.85 + (Math.PI * 0.7 * i) / 6
   spawnParticle(host, cx, cy, Math.cos(a) * 42, Math.sin(a) * 42 - 8, 'fx-drop', palette[i % palette.length], 9, i * 22)
  }
  return
 }

 if (kind === 'warm') {
  const palette = ['#ffcf5c', '#ff9f54', '#fff2c2']
  for (let i = 0; i < 6; i++) {
   const dx = (i - 2.5) * 15
   spawnParticle(host, cx, cy, dx, -34 - (i % 3) * 12, 'fx-puff', palette[i % palette.length], 11, i * 40)
  }
  return
 }

 // Default discovery sparkle
 const palette = ['#ffd65c', '#ff9866', '#72d4cf', '#fff6d6']
 for (let i = 0; i < 8; i++) {
  const a = (Math.PI * 2 * i) / 8
  const dist = 34 + (i % 2) * 18
  spawnParticle(host, cx, cy, Math.cos(a) * dist, Math.sin(a) * dist - 10, 'fx-star', palette[i % palette.length], 10 + (i % 2) * 3, i * 20)
 }
}

export function celebrateStage() {
 if (!motionAllowed()) return
 const host = document.querySelector('main')
 if (!host) return
 const w = host.clientWidth || 800
 const palette = ['#ffd45a', '#f28466', '#5ec4bd', '#fff5cc', '#f49cb2']
 for (let i = 0; i < 18; i++) {
  const el = document.createElement('span')
  el.className = 'fx-confetti'
  el.setAttribute('aria-hidden', 'true')
  const left = 10 + ((i * 37) % 82)
  const drift = ((i % 5) - 2) * 28
  el.style.cssText =
   `left:${left}%;top:-10px;--dx:${drift}px;--fx-c:${palette[i % palette.length]};--fx-s:${9 + (i % 3) * 3}px;animation-delay:${i * 45}ms;animation-duration:${1150 + (i % 4) * 180}ms`
  host.appendChild(el)
  setTimeout(() => el.remove(), 2200)
 }
}

export function pulseDock(actionId) {
 if (!motionAllowed()) return
 const btn = document.querySelector('footer [data-id="' + actionId + '"]')
 if (!btn) return
 btn.classList.remove('dock-pulse')
 void btn.offsetWidth
 btn.classList.add('dock-pulse')
}
