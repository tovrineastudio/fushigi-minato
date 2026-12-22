// Unified 1200x800 isotropic stage rendering foundation for tovemiru-02.
// Manages asset registry (placeholder SVGs or drop-in raster WebP/PNG),
// anchor/grounding alignment, depth/occlusion layering, and accessible hitboxes.
import {art} from './art.js'

export const STAGE_WIDTH = 1200
export const STAGE_HEIGHT = 800

export const LAYER_BANDS = {
 backdrop: 100,
 room_shell: 200,
 wall_fixtures: 300,
 back_furniture: 400,
 mid_actors: 500,
 mid_occluder: 600,
 surface_props: 700,
 front_actors: 800,
 effects: 900
}

const registry = new Map()

export function registerAssets(assetMap) {
 for (const [id, spec] of Object.entries(assetMap)) {
  registry.set(id, {id, ...spec})
 }
}

export function getAsset(id) {
 return registry.get(id) || null
}

export function listRegisteredAssets() {
 return [...registry.values()]
}

function escapeAttr(value) {
 return String(value ?? '')
  .replaceAll('&', '&amp;')
  .replaceAll('"', '&quot;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
}

export function renderAssetVisual(assetId, variant = '') {
 const spec = registry.get(assetId)
 if (!spec) {
  return art(assetId, variant)
 }
 if (spec.kind === 'image') {
  const src = (spec.variants && spec.variants[variant]) || spec.src
  return '<img class="stage-img" src="' + escapeAttr(src) + '" alt="" draggable="false" decoding="async">'
 }
 if (spec.kind === 'art') {
  return art(spec.artId || assetId, variant)
 }
 if (spec.kind === 'svg' && typeof spec.render === 'function') {
  return spec.render(variant)
 }
 return ''
}

function pct(value, total) {
 return ((value / total) * 100).toFixed(4) + '%'
}

export function resolveNodeZ(node) {
 if (typeof node.z === 'number') return node.z
 const band = LAYER_BANDS[node.layer] ?? LAYER_BANDS.surface_props
 const depthTie = Math.round((node.groundY ?? node.y) / 16)
 return band + (node.zOffset || 0) + depthTie
}

function shadowStyle(shadow) {
 if (!shadow) return ''
 const rx = shadow.w ?? 72
 const ry = shadow.h ?? 18
 const ox = shadow.ox ?? 0
 const oy = shadow.oy ?? 0
 const op = shadow.opacity ?? 0.24
 return 'style="--sh-w:' + rx + '%;--sh-h:' + ry + '%;--sh-ox:' + ox + '%;--sh-oy:' + oy + '%;--sh-op:' + op + '"'
}

export function renderStage(sceneSpec, state, ui = {}) {
 const width = sceneSpec.width || STAGE_WIDTH
 const height = sceneSpec.height || STAGE_HEIGHT
 const nodes = sceneSpec.buildNodes(state, ui)
  .filter(Boolean)
  .map((node, order) => ({...node, _z: resolveNodeZ(node), _order: order}))
  .sort((a, b) => a._z - b._z || a._order - b._order)

 const html = nodes.map(node => {
  const spec = registry.get(node.assetId)
  const [ax, ay] = node.anchor || spec?.defaultAnchor || [0.5, 0.5]
  const w = node.w ?? spec?.displayW ?? 100
  const h = node.h ?? spec?.displayH ?? 100
  const style = [
   '--sx:' + pct(node.x, width),
   '--sy:' + pct(node.y, height),
   '--sw:' + pct(w, width),
   '--sh:' + pct(h, height),
   '--ax:' + ax,
   '--ay:' + ay,
   'z-index:' + node._z
  ].join(';')

  const visual = node.html ? '' : renderAssetVisual(node.assetId, node.variant || '')
  const shadowHtml = node.shadow
   ? '<span class="stage-shadow" ' + shadowStyle(node.shadow) + ' aria-hidden="true"></span>'
   : ''
  const classes = [
   'stage-node',
   'layer-' + (node.layer || 'surface_props'),
   node.bleed ? 'stage-bleed' : '',
   node.html ? 'stage-widget' : (node.interactive ? 'stage-interactive' : 'stage-static'),
   node.blocksPointer ? 'stage-occluder' : '',
   node.classes || ''
  ].filter(Boolean).join(' ')

  if (node.html) {
   return '<div data-node="' + escapeAttr(node.id) +
    '" class="' + escapeAttr(classes) +
    '" style="' + style + '">' +
    node.html +
    '</div>'
  }

  if (node.interactive) {
   const actionId = node.actionId || node.id
   const ariaLabel = node.ariaLabel || node.label || actionId
   const pressedAttr = typeof node.pressed === 'boolean' ? ' aria-pressed="' + node.pressed + '"' : ''
   const tagHtml = node.label ? '<b class="stage-tag">' + escapeAttr(node.label) + '</b>' : ''
   const badgeHtml = node.badgeHtml || ''
   return '<button type="button" data-id="' + escapeAttr(actionId) +
    '" data-node="' + escapeAttr(node.id) +
    '" data-asset="' + escapeAttr(node.assetId) +
    '" class="' + escapeAttr(classes) +
    '" style="' + style +
    '" aria-label="' + escapeAttr(ariaLabel) + '"' + pressedAttr + '>' +
    shadowHtml +
    '<span class="stage-visual" aria-hidden="true">' + visual + '</span>' +
    badgeHtml +
    tagHtml +
    '</button>'
  }

  return '<div data-node="' + escapeAttr(node.id) +
   '" data-asset="' + escapeAttr(node.assetId) +
   '" class="' + escapeAttr(classes) +
   '" style="' + style +
   '" aria-hidden="true">' +
   shadowHtml +
   '<span class="stage-visual">' + visual + '</span>' +
   '</div>'
 }).join('')

 const cueHtml = ui.cue ? '<p class="scene-cue">' + escapeAttr(ui.cue) + '</p>' : ''
 const enterCls = ui.sceneChanged ? ' stage-enter' : ''
 return '<div class="stage-viewport" data-stage="' + escapeAttr(sceneSpec.id) + '">' +
  '<div class="stage-frame' + enterCls + '" style="--stage-w:' + width + ';--stage-h:' + height + '">' +
  '<section class="stage-canvas" aria-label="' + escapeAttr(sceneSpec.label) + '">' +
  html + '<div id="stage-fx" class="stage-fx" aria-hidden="true"></div>' + cueHtml +
  '</section></div></div>'
}

// Pure SVG compositor for offline geometric/spatial inspection at native 1200x800 resolution.
// Renders the exact same node list, anchors, shadows, and z-order used in live HTML DOM.
export function compositeStageSvg(sceneSpec, state, ui = {}, options = {}) {
 const width = sceneSpec.width || STAGE_WIDTH
 const height = sceneSpec.height || STAGE_HEIGHT
 const nodes = sceneSpec.buildNodes(state, ui)
  .filter(Boolean)
  .map((node, order) => ({...node, _z: resolveNodeZ(node), _order: order}))
  .sort((a, b) => a._z - b._z || a._order - b._order)

 const body = nodes.map(node => {
  const spec = registry.get(node.assetId)
  const [ax, ay] = node.anchor || spec?.defaultAnchor || [0.5, 0.5]
  const w = node.w ?? spec?.displayW ?? 100
  const h = node.h ?? spec?.displayH ?? 100
  const left = node.x - w * ax
  const top = node.y - h * ay
  const rawSvg = renderAssetVisual(node.assetId, node.variant || '')
  let shadowEl = ''
  if (node.shadow) {
   const rx = (w * (node.shadow.w ?? 72) / 100) / 2
   const ry = (h * (node.shadow.h ?? 18) / 100) / 2
   const cx = node.x + w * ((node.shadow.ox ?? 0) / 100)
   const cy = node.y + h * ((node.shadow.oy ?? 0) / 100)
   shadowEl = `<ellipse cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}" fill="#3d2416" opacity="${node.shadow.opacity ?? 0.24}"/>`
  }
  const inner = rawSvg.replace(
   /^<svg\b([^>]*)>/,
   (_, attrs) => {
    const cleaned = attrs
     .replace(/\b(x|y|width|height)="[^"]*"/g, '')
     .replace(/\bxmlns="[^"]*"/g, '')
    return `<svg x="${left.toFixed(1)}" y="${top.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}"${cleaned}>`
   }
  )
  let tagEl = ''
  if (options.showTags && node.interactive && node.label) {
   const tx = node.x
   const ty = top + h + 14
   const tw = Math.max(66, node.label.length * 16 + 20)
   tagEl = `<g><rect x="${(tx - tw / 2).toFixed(1)}" y="${(ty - 14).toFixed(1)}" width="${tw}" height="24" rx="12" fill="#fff6dc" stroke="#7d4c27" stroke-width="2"/><text x="${tx.toFixed(1)}" y="${(ty + 3).toFixed(1)}" text-anchor="middle" font-size="13" font-family="sans-serif" font-weight="700" fill="#493122">${escapeAttr(node.label)}</text></g>`
  }
  let debugEl = ''
  if (options.debugOverlay) {
   debugEl = `<rect x="${left.toFixed(1)}" y="${top.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="none" stroke="${node.interactive ? '#0b84a5' : '#888'}" stroke-width="1.5" stroke-dasharray="4 3"/>` +
    `<circle cx="${node.x.toFixed(1)}" cy="${node.y.toFixed(1)}" r="3.5" fill="#d93b3b"/>`
  }
  return shadowEl + inner + tagEl + debugEl
 }).join('\n')

 const hudSafe = options.showHudSafe
  ? '<rect x="0" y="0" width="1200" height="72" fill="#174e58" opacity="0.16"/>' +
    '<rect x="0" y="716" width="1200" height="84" fill="#174e58" opacity="0.16"/>'
  : ''

 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">${body}${hudSafe}</svg>`
}
