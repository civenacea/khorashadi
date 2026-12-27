/**
 * Deterministic architectural geometry for the homepage film.
 *
 * One building — a four-storey limestone, concrete and glass residence — is defined once in
 * metres. Every frame is derived from this single model:
 *   · the hand sketch projects its edges,
 *   · the CAD sheet cuts its plan, section and south elevation from the same dimensions,
 *   · the Revit, structure and facade frames render the same volumes.
 *
 * x runs left → right along the long facade, y runs from the back of the site to the pool in
 * front (larger y is closer to the viewer), z is height above the plaza.
 */

export type Pt = [number, number]
export type V3 = [number, number, number]

const r1 = (value: number) => Math.round(value * 10) / 10
const r2 = (value: number) => Math.round(value * 100) / 100

/* ------------------------------------------------------------------ *
 * Axonometric projection — shared by every drawn frame
 * ------------------------------------------------------------------ */

export const AXO_VIEW = { w: 1200, h: 800 } as const

const ISO_X = 0.8660254
const rawProject = (x: number, y: number, z: number): Pt => [(x - y) * ISO_X, (x + y) * 0.5 - z]

/** World-space points that must stay inside the plate: building, pool and planting. */
const FIT_POINTS: V3[] = [
  [-3.4, -0.15, 15.32],
  [-3.4, 14.35, 15.32],
  [20.9, 14.35, 15.32],
  [0, 0, 0],
  [26.6, 14, 0],
  [26.6, 0, 0],
  [20.1, 0.7, 19.25],
  [26.9, 12.7, 19.25],
  [-5.7, 21.4, 0.12],
  [29.7, 21.4, 0.12],
  [29.7, 16.4, 0],
  [-6.4, 15.6, 0],
  [29.0, 14.2, 0],
]

const projectFit = (() => {
  const points: Pt[] = FIT_POINTS.map(([px, py, pz]) => rawProject(px, py, pz))
  const xs = points.map((p) => p[0])
  const ys = points.map((p) => p[1])
  const minX = Math.min(...xs)
  const maxX = Math.max(...xs)
  const minY = Math.min(...ys)
  const maxY = Math.max(...ys)
  const padX = 36
  const padTop = 26
  const padBottom = 26
  const s = Math.min((AXO_VIEW.w - padX * 2) / (maxX - minX), (AXO_VIEW.h - padTop - padBottom) / (maxY - minY))
  const ox = padX + (AXO_VIEW.w - padX * 2 - (maxX - minX) * s) / 2 - minX * s
  const oy = padTop + (AXO_VIEW.h - padTop - padBottom - (maxY - minY) * s) / 2 - minY * s
  return { s, ox, oy }
})()

/** Project a world point to the shared 1200 × 800 plate. */
export function project(x: number, y: number, z: number): Pt {
  const [rx, ry] = rawProject(x, y, z)
  return [r1(projectFit.ox + rx * projectFit.s), r1(projectFit.oy + ry * projectFit.s)]
}

const straight = (a: Pt, b: Pt) => `M${a[0]} ${a[1]}L${b[0]} ${b[1]}`
const polyPath = (points: Pt[]) => points.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0]} ${p[1]}`).join('') + 'Z'

/** Path of a rectangle lying in the front plane y = const. */
export const frontQuad = (y: number, x0: number, x1: number, z0: number, z1: number) =>
  polyPath([project(x0, y, z0), project(x1, y, z0), project(x1, y, z1), project(x0, y, z1)])

/** Path of a rectangle lying in the right-hand plane x = const. */
export const rightQuad = (x: number, y0: number, y1: number, z0: number, z1: number) =>
  polyPath([project(x, y0, z0), project(x, y1, z0), project(x, y1, z1), project(x, y0, z1)])

/** Path of a rectangle lying in the horizontal plane z = const. */
export const topQuad = (z: number, x0: number, x1: number, y0: number, y1: number) =>
  polyPath([project(x0, y0, z), project(x1, y0, z), project(x1, y1, z), project(x0, y1, z)])

/* ------------------------------------------------------------------ *
 * The building — one set of dimensions used everywhere
 * ------------------------------------------------------------------ */

export const B = {
  z: { ground: 0, podium: 0.75, mezz: 4.35, l3: 8.1, l4: 11.55, roof: 15.0, roofCap: 15.32, coreTop: 18.9, coreCap: 19.25 },
  x: {
    roofL: -3.4,
    blockL: -2.6,
    wingL: 0,
    wingR: 6.2,
    glassR: 20.4,
    coreR: 26.6,
    coreCapL: 20.1,
    coreCapR: 26.9,
    roofR: 20.9,
    stepL: 16.9,
    stepR: 21.8,
  },
  y: {
    roofB: -0.15,
    blockB: 0.2,
    coreCapB: 0.7,
    coreB: 1.0,
    wingB: 1.4,
    glassB: 2.6,
    glassF: 11.6,
    wingF: 12.2,
    coreF: 12.4,
    blockF: 14.0,
    roofF: 14.35,
    stepF1: 14.55,
    stepF2: 15.1,
    stepF3: 15.65,
  },
} as const

/** Structural column grid (metres). */
export const GRID = { x: [3.4, 9.6, 15.8, 20.0], y: [3.6, 8.2, 12.4] } as const

/** Openings on the facades — shared by the sketch, elevation and facade render. */
export const OPENINGS = {
  ribbonLow: { x: [0.6, 17.4], z: [9.45, 11.05] },
  ribbonHigh: { x: [-1.4, 17.8], z: [12.85, 14.25] },
  coreSlotV: { x: [23.0, 23.9], z: [3.6, 12.6] },
  coreSlotH: { x: [21.4, 25.8], z: [16.2, 17.4] },
  wingWindows: [
    { x: [1.3, 2.9], z: [2.9, 4.9] },
    { x: [3.6, 5.2], z: [2.9, 4.9] },
  ],
  lobbyDoor: { x: [16.2, 18.2], z: [0.75, 3.9] },
  balconyDoor: { x: [-1.6, 0.8], z: [8.42, 10.9] },
} as const

export type Role =
  | 'stone'
  | 'concrete'
  | 'core'
  | 'glass'
  | 'roof'
  | 'balcony'
  | 'paving'
  | 'water'
  | 'structure'
  | 'column'
  | 'beam'
  | 'slab'
  | 'foundation'
  | 'stair'

export interface Box {
  id: string
  role: Role
  x: [number, number]
  y: [number, number]
  z: [number, number]
}

export function boxPaths(b: Box) {
  return {
    top: topQuad(b.z[1], b.x[0], b.x[1], b.y[0], b.y[1]),
    front: frontQuad(b.y[1], b.x[0], b.x[1], b.z[0], b.z[1]),
    right: rightQuad(b.x[1], b.y[0], b.y[1], b.z[0], b.z[1]),
  }
}

const { z, x, y } = B

/* ----- architectural volumes ----- */

export const PODIUM: Box[] = [
  { id: 'podium', role: 'stone', x: [0, x.coreR], y: [0, y.blockF], z: [0, z.podium] },
  { id: 'step-3', role: 'paving', x: [x.stepL, x.stepR], y: [y.stepF2, y.stepF3], z: [0, 0.17] },
  { id: 'step-2', role: 'paving', x: [x.stepL, x.stepR], y: [y.stepF1, y.stepF2], z: [0, 0.34] },
  { id: 'step-1', role: 'paving', x: [x.stepL, x.stepR], y: [y.blockF, y.stepF1], z: [0, 0.52] },
]

export const POOL_COPING: Box = { id: 'pool-coping', role: 'stone', x: [-5.7, 29.7], y: [16.4, 21.4], z: [0, 0.12] }
export const POOL_WATER: Box = { id: 'pool', role: 'water', x: [-5.3, 29.3], y: [16.8, 21.0], z: [0.12, 0.16] }

export const ARCH_BOXES: Box[] = [
  { id: 'left-wing', role: 'stone', x: [x.wingL, x.wingR], y: [y.wingB, y.wingF], z: [z.podium, z.l3] },
  { id: 'glass-base', role: 'glass', x: [x.wingR, x.glassR], y: [y.glassB, y.glassF], z: [z.podium, z.l3] },
  { id: 'main-block', role: 'stone', x: [x.blockL, x.glassR], y: [y.blockB, y.blockF], z: [z.l3, z.roof] },
  { id: 'roof-cap', role: 'roof', x: [x.roofL, x.roofR], y: [y.roofB, y.roofF], z: [z.roof, z.roofCap] },
  { id: 'balcony', role: 'balcony', x: [x.blockL, 1.4], y: [y.blockF, 15.7], z: [z.l3, 8.38] },
  { id: 'balcony-glass', role: 'glass', x: [x.blockL, 1.4], y: [15.52, 15.68], z: [8.38, 9.5] },
  { id: 'core', role: 'core', x: [x.glassR, x.coreR], y: [y.coreB, y.coreF], z: [z.podium, z.coreTop] },
  { id: 'core-cap', role: 'roof', x: [x.coreCapL, x.coreCapR], y: [y.coreCapB, 12.7], z: [z.coreTop, z.coreCap] },
]

/* ----- structure ----- */

export const COLUMN_BOXES: Box[] = GRID.x.flatMap((cx) =>
  GRID.y.map((cy) => ({
    id: `col-${cx}-${cy}`,
    role: 'column' as Role,
    x: [cx - 0.28, cx + 0.28] as [number, number],
    y: [cy - 0.28, cy + 0.28] as [number, number],
    z: [z.podium, z.roof] as [number, number],
  })),
)

const STAIR_STEP = 0.27
const STAIR_X0 = 6.92
const STAIR_FLOOR_A = z.podium
const STAIR_LANDING = z.mezz
const STAIR_FLOOR_B = z.l3

export const STAIR_BOXES: Box[] = [
  ...Array.from({ length: 12 }, (_, i): Box => {
    const rise = (STAIR_LANDING - STAIR_FLOOR_A) / 12
    return {
      id: `stair-a-${i}`,
      role: 'stair',
      x: [STAIR_X0 + i * STAIR_STEP, STAIR_X0 + (i + 1) * STAIR_STEP],
      y: [6.4, 7.8],
      z: [STAIR_FLOOR_A, STAIR_FLOOR_A + (i + 1) * rise],
    }
  }),
  { id: 'stair-landing', role: 'stair', x: [STAIR_X0 + 12 * STAIR_STEP, 10.9], y: [6.4, 10.0], z: [STAIR_LANDING, STAIR_LANDING + 0.27] },
  ...Array.from({ length: 12 }, (_, i): Box => {
    const rise = (STAIR_FLOOR_B - STAIR_LANDING) / 12
    const x1 = STAIR_X0 + 12 * STAIR_STEP - i * STAIR_STEP
    return {
      id: `stair-b-${i}`,
      role: 'stair',
      x: [x1 - STAIR_STEP, x1],
      y: [8.6, 10.0],
      z: [STAIR_FLOOR_A, STAIR_LANDING + (i + 1) * rise],
    }
  }),
]

const noBeam = (id: string, bx: [number, number], by: [number, number], bz: [number, number]): Box => ({
  id,
  role: 'beam',
  x: bx,
  y: by,
  z: bz,
})

/** Beams framing one floor level; `top` is the underside of the slab. */
function beamGrid(prefix: string, top: number, xr: [number, number], yr: [number, number]): Box[] {
  const depth = 0.42
  const w = 0.38
  const zr: [number, number] = [top - depth, top]
  const out: Box[] = [
    noBeam(`${prefix}-beam-front`, [xr[0], xr[1]], [yr[1] - w, yr[1]], zr),
    noBeam(`${prefix}-beam-back`, [xr[0], xr[1]], [yr[0], yr[0] + w], zr),
    noBeam(`${prefix}-beam-left`, [xr[0], xr[0] + w], [yr[0], yr[1]], zr),
    noBeam(`${prefix}-beam-right`, [xr[1] - w, xr[1]], [yr[0], yr[1]], zr),
  ]
  for (const gx of GRID.x) {
    if (gx <= xr[0] + 0.3 || gx >= xr[1] - 0.3) continue
    out.push(noBeam(`${prefix}-beam-x${gx}`, [gx - w / 2, gx + w / 2], [yr[0] + w, yr[1] - w], zr))
  }
  for (const gy of GRID.y) {
    if (gy <= yr[0] + 0.3 || gy >= yr[1] - 0.3) continue
    out.push(noBeam(`${prefix}-beam-y${gy}`, [xr[0] + w, xr[1] - w], [gy - w / 2, gy + w / 2], zr))
  }
  return out
}

export const STRUCT = {
  raft: { id: 'raft', role: 'foundation', x: [0.3, 26.3], y: [0.3, 14.3], z: [0, z.podium] } as Box,
  core: { id: 'core', role: 'core', x: [x.glassR, x.coreR], y: [y.coreB, y.coreF], z: [0, z.coreTop] } as Box,
  coreCap: { id: 'core-cap', role: 'core', x: [x.coreCapL, x.coreCapR], y: [y.coreCapB, 12.7], z: [z.coreTop, z.coreCap] } as Box,
  level3: {
    beams: beamGrid('l3', z.l3, [-2.8, x.glassR], [0, y.blockF]),
    slabs: [
      { id: 'l3-slab-left', role: 'slab', x: [-2.8, x.wingR], y: [0, y.blockF], z: [z.l3, 8.4] },
      { id: 'l3-slab-right', role: 'slab', x: [10.9, x.glassR], y: [0, y.blockF], z: [z.l3, 8.4] },
    ] as Box[],
  },
  level4: {
    beams: beamGrid('l4', z.l4, [-2.4, x.glassR], [0.4, 13.8]),
    slabs: [{ id: 'l4-slab', role: 'slab', x: [10.8, x.glassR], y: [0.4, 13.8], z: [z.l4, 11.85] }] as Box[],
  },
  roof: {
    beams: beamGrid('rf', z.roof, [x.roofL, x.roofR], [y.roofB, y.roofF]),
    slabs: [{ id: 'roof-slab', role: 'slab', x: [10.8, x.roofR], y: [y.roofB, y.roofF], z: [z.roof, z.roofCap] }] as Box[],
  },
  mezz: {
    beams: beamGrid('mezz', z.mezz, [10.9, x.glassR], [2.6, y.glassF]),
    slabs: [{ id: 'mezz-slab', role: 'slab', x: [10.9, x.glassR], y: [2.6, y.glassF], z: [z.mezz, 4.62] }] as Box[],
  },
  stair: STAIR_BOXES,
  columns: COLUMN_BOXES,
}

/* ----- sketch strokes ----- */

export type DrawKind = 'outline' | 'detail' | 'guide' | 'dim' | 'accent' | 'hatch'

export interface Stroke {
  d: string
  kind: DrawKind
  from: number
  to: number
  opacity?: number
}

export interface DrawingLabel {
  x: number
  y: number
  text: string
  size?: number
  anchor?: 'start' | 'middle' | 'end'
  tone?: 'gold' | 'muted' | 'ivory'
  rotate?: number
}

type Range = readonly [number, number]

function mulberry(seed: number) {
  let state = seed
  return () => {
    state = (state + 0x6d2b79f5) | 0
    let t = Math.imul(state ^ (state >>> 15), 1 | state)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** A pencil line: slight overshoot at both ends and a soft bow through the middle. */
function sketchLine(a: Pt, b: Pt, rnd: () => number, overshoot: number, bow: number): string {
  const dx = b[0] - a[0]
  const dy = b[1] - a[1]
  const len = Math.hypot(dx, dy) || 1
  const ux = dx / len
  const uy = dy / len
  const x0 = a[0] - ux * overshoot * (0.35 + rnd() * 0.65)
  const y0 = a[1] - uy * overshoot * (0.35 + rnd() * 0.65)
  const x1 = b[0] + ux * overshoot * (0.35 + rnd() * 0.65)
  const y1 = b[1] + uy * overshoot * (0.35 + rnd() * 0.65)
  const cx = (x0 + x1) / 2 - uy * (rnd() * 2 - 1) * bow
  const cy = (y0 + y1) / 2 + ux * (rnd() * 2 - 1) * bow
  return `M${r1(x0)} ${r1(y0)}Q${r1(cx)} ${r1(cy)} ${r1(x1)} ${r1(y1)}`
}

interface EdgeSeg {
  a: Pt
  b: Pt
  kind: DrawKind
  ghost?: boolean
}

/** The nine visible edges of a box seen from (+x, +y, +z). */
function boxEdges(b: Box): EdgeSeg[] {
  const [x0, x1] = b.x
  const [y0, y1] = b.y
  const [z0, z1] = b.z
  const P = project
  const tl = P(x0, y0, z1) // top back-left
  const tr = P(x1, y0, z1) // top back-right
  const fr = P(x1, y1, z1) // top front-right
  const fl = P(x0, y1, z1) // top front-left
  const trb = P(x1, y0, z0)
  const frb = P(x1, y1, z0)
  const flb = P(x0, y1, z0)
  return [
    { a: tl, b: tr, kind: 'outline', ghost: true },
    { a: tr, b: fr, kind: 'outline', ghost: true },
    { a: fr, b: fl, kind: 'outline', ghost: true },
    { a: fl, b: tl, kind: 'outline', ghost: true },
    { a: tr, b: trb, kind: 'outline', ghost: true },
    { a: fr, b: frb, kind: 'outline', ghost: true },
    { a: fl, b: flb, kind: 'outline', ghost: true },
    { a: trb, b: frb, kind: 'detail' },
    { a: frb, b: flb, kind: 'detail' },
  ]
}

const SKETCH_PLAN: { id: string; range: Range }[] = [
  { id: 'pool-coping', range: [0.0, 0.1] },
  { id: 'podium', range: [0.02, 0.14] },
  { id: 'pool', range: [0.08, 0.16] },
  { id: 'step-3', range: [0.08, 0.15] },
  { id: 'step-2', range: [0.1, 0.17] },
  { id: 'step-1', range: [0.12, 0.19] },
  { id: 'core', range: [0.14, 0.38] },
  { id: 'core-cap', range: [0.34, 0.4] },
  { id: 'left-wing', range: [0.18, 0.36] },
  { id: 'glass-base', range: [0.26, 0.46] },
  { id: 'main-block', range: [0.34, 0.62] },
  { id: 'roof-cap', range: [0.56, 0.72] },
  { id: 'balcony', range: [0.66, 0.75] },
  { id: 'balcony-glass', range: [0.72, 0.79] },
]

const SKETCH_BOXES: Record<string, Box> = Object.fromEntries(
  [...ARCH_BOXES, ...PODIUM, POOL_COPING, POOL_WATER].map((b) => [b.id, b]),
)

function buildSketchStrokes(): Stroke[] {
  const rnd = mulberry(9041)
  const strokes: Stroke[] = []
  const boxes = SKETCH_PLAN.map((entry) => ({ box: SKETCH_BOXES[entry.id], range: entry.range }))

  for (const { box, range } of boxes) {
    const edges = boxEdges(box)
    const n = edges.length
    edges.forEach((edge, index) => {
      const t0 = range[0] + (range[1] - range[0]) * (index / n) * 0.55
      const t1 = Math.min(range[1], t0 + (range[1] - range[0]) * 0.55 + 0.02)
      const isOutline = edge.kind === 'outline'
      strokes.push({
        d: sketchLine(edge.a, edge.b, rnd, isOutline ? 6 : 3.5, isOutline ? 1.7 : 1.1),
        kind: edge.kind,
        from: t0,
        to: t1,
      })
      if (edge.ghost) {
        strokes.push({
          d: sketchLine(edge.a, edge.b, rnd, 10, 3.4),
          kind: 'detail',
          from: Math.min(t1 + 0.015, 0.97),
          to: Math.min(t1 + 0.075, 1),
          opacity: 0.34,
        })
      }
    })
  }

  // Drafting guides — verticals from the main corners, ground datums
  const guide = (xw: number, yw: number, z0: number, z1: number, range: Range) => {
    strokes.push({ d: straight(project(xw, yw, z0), project(xw, yw, z1)), kind: 'guide', from: range[0], to: range[1], opacity: 0.55 })
  }
  guide(x.blockL, y.blockF, z.ground, 18.6, [0.02, 0.16])
  guide(x.glassR, y.coreF, 0, 20.6, [0.1, 0.26])
  guide(x.roofL, y.roofF, 0, 18.8, [0.08, 0.22])

  // Construction lines across the top, as a draughtsman would strike them
  const topFrom = project(x.roofL, y.roofF, z.roofCap)
  strokes.push({ d: straight([topFrom[0] - 26, topFrom[1]], [topFrom[0] + 210, topFrom[1] - 18]), kind: 'guide', from: 0.06, to: 0.2, opacity: 0.4 })
  const topRight = project(x.coreCapR, y.coreCapB, z.coreCap)
  strokes.push({
    d: straight([topRight[0] - 150, topRight[1] + 4], [topRight[0] + 30, topRight[1] - 2]),
    kind: 'guide',
    from: 0.12,
    to: 0.26,
    opacity: 0.4,
  })

  // Openings — ribbons, slots, windows, door, balustrade
  const rectStroke = (quad: string, range: Range, kind: DrawKind = 'outline', opacity?: number) =>
    strokes.push({ d: quad, kind, from: range[0], to: range[1], opacity })

  rectStroke(frontQuad(y.blockF, OPENINGS.ribbonLow.x[0], OPENINGS.ribbonLow.x[1], OPENINGS.ribbonLow.z[0], OPENINGS.ribbonLow.z[1]), [0.58, 0.76])
  rectStroke(frontQuad(y.blockF, OPENINGS.ribbonHigh.x[0], OPENINGS.ribbonHigh.x[1], OPENINGS.ribbonHigh.z[0], OPENINGS.ribbonHigh.z[1]), [0.62, 0.82])
  for (let i = 1; i < 12; i += 1) {
    const xm = OPENINGS.ribbonLow.x[0] + ((OPENINGS.ribbonLow.x[1] - OPENINGS.ribbonLow.x[0]) * i) / 12
    strokes.push({
      d: straight(project(xm, y.blockF, OPENINGS.ribbonLow.z[0]), project(xm, y.blockF, OPENINGS.ribbonLow.z[1])),
      kind: 'detail',
      from: 0.68 + i * 0.008,
      to: 0.76 + i * 0.008,
      opacity: 0.8,
    })
  }
  for (let i = 1; i < 13; i += 1) {
    const xm = OPENINGS.ribbonHigh.x[0] + ((OPENINGS.ribbonHigh.x[1] - OPENINGS.ribbonHigh.x[0]) * i) / 13
    strokes.push({
      d: straight(project(xm, y.blockF, OPENINGS.ribbonHigh.z[0]), project(xm, y.blockF, OPENINGS.ribbonHigh.z[1])),
      kind: 'detail',
      from: 0.72 + i * 0.008,
      to: 0.8 + i * 0.008,
      opacity: 0.8,
    })
  }

  rectStroke(frontQuad(y.coreF, OPENINGS.coreSlotV.x[0], OPENINGS.coreSlotV.x[1], OPENINGS.coreSlotV.z[0], OPENINGS.coreSlotV.z[1]), [0.56, 0.72], 'outline')
  rectStroke(frontQuad(y.coreF, OPENINGS.coreSlotH.x[0], OPENINGS.coreSlotH.x[1], OPENINGS.coreSlotH.z[0], OPENINGS.coreSlotH.z[1]), [0.6, 0.76], 'outline')

  for (const win of OPENINGS.wingWindows) {
    rectStroke(frontQuad(y.wingF, win.x[0], win.x[1], win.z[0], win.z[1]), [0.58, 0.74], 'detail')
  }

  rectStroke(frontQuad(y.glassF, OPENINGS.lobbyDoor.x[0], OPENINGS.lobbyDoor.x[1], OPENINGS.lobbyDoor.z[0], OPENINGS.lobbyDoor.z[1]), [0.66, 0.8], 'outline')
  rectStroke(frontQuad(y.blockF, OPENINGS.balconyDoor.x[0], OPENINGS.balconyDoor.x[1], OPENINGS.balconyDoor.z[0], OPENINGS.balconyDoor.z[1]), [0.66, 0.78], 'detail')

  // Curtain-wall mullions on the recessed glazing
  for (let i = 0; i <= 10; i += 1) {
    const xm = x.wingR + ((x.glassR - x.wingR) * i) / 10
    strokes.push({
      d: straight(project(xm, y.glassF, z.podium), project(xm, y.glassF, z.l3)),
      kind: 'detail',
      from: 0.58 + i * 0.012,
      to: 0.72 + i * 0.012,
      opacity: 0.55,
    })
  }
  for (const zt of [z.mezz, 6.25]) {
    strokes.push({
      d: straight(project(x.wingR, y.glassF, zt), project(x.glassR, y.glassF, zt)),
      kind: 'detail',
      from: 0.7,
      to: 0.84,
      opacity: 0.55,
    })
  }

  // Balcony balustrade
  strokes.push({
    d: straight(project(x.blockL, 15.6, 9.5), project(1.4, 15.6, 9.5)),
    kind: 'outline',
    from: 0.76,
    to: 0.84,
    opacity: 0.9,
  })

  // Core formwork marks
  for (let i = 1; i < 8; i += 1) {
    const zm = z.podium + ((z.coreTop - z.podium) * i) / 8
    strokes.push({
      d: straight(project(x.glassR, y.coreF, zm), project(x.coreR, y.coreF, zm)),
      kind: 'detail',
      from: 0.58 + i * 0.012,
      to: 0.68 + i * 0.012,
      opacity: 0.3,
    })
  }

  // Stone coursing on the main volume
  for (let i = 1; i < 9; i += 1) {
    const xm = x.blockL + ((x.glassR - x.blockL) * i) / 9
    strokes.push({
      d: straight(project(xm, y.blockF, z.l3 + 0.3), project(xm, y.blockF, z.roof - 0.2)),
      kind: 'detail',
      from: 0.56 + i * 0.014,
      to: 0.68 + i * 0.014,
      opacity: 0.26,
    })
  }

  // Warm light line under the cantilever — the signature stroke
  strokes.push({
    d: straight(project(x.blockL, y.blockF, z.l3 - 0.06), project(x.glassR, y.blockF, z.l3 - 0.06)),
    kind: 'accent',
    from: 0.84,
    to: 0.97,
  })

  // Leaders that sit in the clear margins around the drawing
  const cantTip = project(x.blockL, y.blockF, 11.4)
  strokes.push({ d: straight(cantTip, [342, 200]), kind: 'detail', from: 0.82, to: 0.9, opacity: 0.85 })
  const corePt = project(x.coreR, y.coreB, 17.8)
  strokes.push({ d: straight(corePt, [1012, 204]), kind: 'detail', from: 0.84, to: 0.92, opacity: 0.8 })

  // Overall dimensions, drawn in the open margin on the right
  const dimTop = project(x.coreR, y.coreB, z.coreCap)
  const dimBottom = project(x.coreR, y.coreB, 0)
  const dimX = 1084
  strokes.push({ d: straight([dimX, dimTop[1]], [dimX, dimBottom[1]]), kind: 'dim', from: 0.8, to: 0.92 })
  for (const p of [dimTop, dimBottom]) {
    strokes.push({ d: straight([dimX - 16, p[1]], [dimX + 10, p[1]]), kind: 'dim', from: 0.76, to: 0.86, opacity: 0.8 })
    strokes.push({ d: straight([dimX - 6, p[1] + 7], [dimX + 6, p[1] - 7]), kind: 'dim', from: 0.78, to: 0.88 })
  }

  return strokes
}

export const SKETCH_STROKES: Stroke[] = buildSketchStrokes()

/** Faces that receive graphite hatching in the sketch (shadow sides). */
export const SKETCH_HATCH: { d: string; range: Range }[] = [
  { d: rightQuad(x.coreR, y.coreB, y.coreF, z.podium, z.coreTop), range: [0.72, 1] },
  { d: rightQuad(x.roofR, y.roofB, y.roofF, z.roof, z.roofCap), range: [0.76, 1] },
  { d: rightQuad(x.blockL + 23, y.blockB, y.coreF, z.l3, z.roof), range: [0.74, 1] },
]

export const SKETCH_LABELS: DrawingLabel[] = (() => {
  const dimTop = project(x.coreR, y.coreB, z.coreCap)
  const dimBottom = project(x.coreR, y.coreB, 0)
  const dimX = 1084
  return [
    { x: 334, y: 194, text: 'CANTILEVER 6.20 m', anchor: 'end', tone: 'gold', size: 14.5 },
    { x: 1018, y: 190, text: 'BOARD-FORMED', tone: 'muted', size: 13.5 },
    { x: 1018, y: 207, text: 'CONCRETE CORE', tone: 'muted', size: 13.5 },
    { x: dimX + 2, y: (dimTop[1] + dimBottom[1]) / 2, text: '19 250', anchor: 'middle', rotate: -90, tone: 'muted', size: 13.5 },
    { x: 40, y: 760, text: 'CONCEPT SKETCH · AXONOMETRIC STUDY', tone: 'gold', size: 16 },
    { x: 40, y: 782, text: 'KANT HOUSE · LIMESTONE / CONCRETE / BRONZE · SHEET SA-01 · 1:100', tone: 'muted', size: 12.5 },
    { x: 1160, y: 782, text: 'STUDY 01', anchor: 'end', tone: 'muted', size: 12.5 },
  ]
})()

/* ------------------------------------------------------------------ *
 * 2D inset helpers — CAD plan, section and south elevation
 * ------------------------------------------------------------------ */

export const INSET_VIEW = {
  plan: { w: 560, h: 330 },
  section: { w: 520, h: 330 },
  elevation: { w: 740, h: 330 },
} as const

const mapTime = (strokes: Stroke[], base: number, span: number): Stroke[] =>
  strokes.map((s) => ({ ...s, from: base + s.from * span, to: base + s.to * span }))

function spread(range: Range, k: number, n: number, share = 0.5): Range {
  const [from, to] = range
  const span = to - from
  const start = from + span * (k / Math.max(1, n)) * share
  return [start, Math.min(to, start + span * (1 - share * 0.55))]
}

/** 45° hatch lines clipped to a rectangle. */
function hatchRect(x0: number, y0: number, x1: number, y1: number, step = 6): string[] {
  const lines: string[] = []
  const lo = r2(x0 - y1)
  const hi = r2(x1 - y0)
  for (let c = lo; c <= hi; c += step) {
    const ya = Math.max(y0, x0 - c)
    const yb = Math.min(y1, x1 - c)
    if (yb - ya < 1.5) continue
    lines.push(straight([r1(ya + c), r1(ya)], [r1(yb + c), r1(yb)]))
  }
  return lines
}

interface InsetRc {
  stroke: (d: string, kind: DrawKind, range: Range, opacity?: number) => void
  line: (a: Pt, b: Pt, kind: DrawKind, range: Range, opacity?: number) => void
  rect: (x0: number, y0: number, x1: number, y1: number, kind: DrawKind, range: Range, opacity?: number) => void
  arc: (cx: number, cy: number, rad: number, a0: number, a1: number, kind: DrawKind, range: Range, opacity?: number) => void
  hatch: (x0: number, y0: number, x1: number, y1: number, range: Range, step?: number) => void
  strokes: Stroke[]
  labels: DrawingLabel[]
  text: (label: DrawingLabel) => void
}

function createInset(): InsetRc {
  const strokes: Stroke[] = []
  const labels: DrawingLabel[] = []
  const rc: InsetRc = {
    strokes,
    labels,
    stroke(d, kind, [from, to], opacity) {
      strokes.push({ d, kind, from, to, opacity })
    },
    line(a, b, kind, range, opacity) {
      rc.stroke(straight(a, b), kind, range, opacity)
    },
    rect(x0, y0, x1, y1, kind, range, opacity) {
      rc.stroke(polyPath([[x0, y0], [x1, y0], [x1, y1], [x0, y1]]), kind, range, opacity)
    },
    arc(cx, cy, rad, a0, a1, kind, range, opacity) {
      const pt = (deg: number): Pt => [r1(cx + Math.cos((deg * Math.PI) / 180) * rad), r1(cy + Math.sin((deg * Math.PI) / 180) * rad)]
      const a = pt(a0)
      const b = pt(a1)
      rc.stroke(`M${a[0]} ${a[1]}A${rad} ${rad} 0 0 1 ${b[0]} ${b[1]}`, kind, range, opacity)
    },
    hatch(x0, y0, x1, y1, range, step = 6) {
      hatchRect(x0, y0, x1, y1, step).forEach((d, index, all) => {
        rc.stroke(d, 'hatch', spread(range, index, all.length, 0.8), 0.7)
      })
    },
    text(label) {
      labels.push(label)
    },
  }
  return rc
}

/* ----- Ground floor plan ----- */

function buildPlan() {
  const rc = createInset()
  const X = (wx: number) => r2(64 + (wx + 4) * 14.3)
  const Y = (wy: number) => r2(60 + (wy + 1) * 13.2)
  const P = (wx: number, wy: number): Pt => [X(wx), Y(wy)]

  // Structural grid
  for (let i = 0; i < GRID.x.length; i += 1) {
    const gx = GRID.x[i]
    rc.line([X(gx), 52], [X(gx), Y(15.6)], 'guide', spread([0, 0.16], i, 4, 0.7), 0.55)
    rc.arc(X(gx), 42, 10, 0, 360, 'guide', [0.12, 0.24], 0.9)
    rc.text({ x: X(gx), y: 46.4, text: 'ABCD'[i], anchor: 'middle', tone: 'gold', size: 12.5 })
  }
  for (let j = 0; j < GRID.y.length; j += 1) {
    const gy = GRID.y[j]
    rc.line([30, Y(gy)], [X(27.8), Y(gy)], 'guide', spread([0.02, 0.18], j, 3, 0.7), 0.55)
    rc.arc(20, Y(gy), 11, 0, 360, 'guide', [0.14, 0.26], 0.9)
    rc.text({ x: 20, y: Y(gy) + 4, text: `${j + 1}`, anchor: 'middle', tone: 'gold', size: 13 })
  }

  // Podium, overhangs, roof eaves
  rc.rect(X(0), Y(0), X(26.6), Y(14), 'outline', [0.06, 0.22])
  rc.rect(X(-3.4), Y(-0.15), X(20.9), Y(14.35), 'guide', [0.1, 0.24], 0.7)
  rc.rect(X(-2.6), Y(0.2), X(20.4), Y(14.0), 'guide', [0.12, 0.26], 0.8)
  rc.rect(X(-2.6), Y(14.0), X(1.4), Y(15.7), 'detail', [0.14, 0.26])
  rc.line(P(1.4, 14.0), P(1.4, 15.7), 'detail', [0.16, 0.28])

  // Left wing walls
  rc.rect(X(0), Y(1.4), X(6.2), Y(12.2), 'outline', [0.14, 0.34])
  rc.rect(X(0.35), Y(1.75), X(5.85), Y(11.85), 'detail', [0.2, 0.38])
  rc.line(P(1.3, 12.2), P(1.3, 11.85), 'detail', [0.26, 0.34])
  rc.line(P(2.9, 12.2), P(2.9, 11.85), 'detail', [0.27, 0.35])
  rc.line(P(3.6, 12.2), P(3.6, 11.85), 'detail', [0.28, 0.36])
  rc.line(P(5.2, 12.2), P(5.2, 11.85), 'detail', [0.29, 0.37])

  // Double-height glazed lobby
  rc.rect(X(6.2), Y(2.6), X(20.4), Y(11.6), 'outline', [0.18, 0.36])
  for (let i = 0; i <= 10; i += 1) {
    const gx = 6.2 + ((20.4 - 6.2) * i) / 10
    rc.line(P(gx, 11.6), P(gx, 11.3), 'detail', [0.3 + i * 0.008, 0.38 + i * 0.008])
  }
  rc.rect(X(16.2), Y(11.3), X(16.6), Y(11.9), 'outline', [0.3, 0.4])
  rc.rect(X(17.8), Y(11.3), X(18.2), Y(11.9), 'outline', [0.3, 0.4])
  rc.arc(X(16.6), Y(11.9), X(18.2) - X(16.6), 270, 360, 'detail', [0.34, 0.46], 0.85)
  rc.line(P(16.6, 11.9), P(18.2, 11.0), 'detail', [0.34, 0.46], 0.7)

  // Stair in the double-height void
  const stairX = (wx: number) => X(wx)
  rc.rect(stairX(6.92), Y(6.4), stairX(10.16), Y(7.8), 'detail', [0.34, 0.5])
  for (let i = 1; i < 12; i += 1) {
    const gx = 6.92 + i * 0.27
    rc.line(P(gx, 6.4), P(gx, 7.8), 'detail', [0.36 + i * 0.007, 0.42 + i * 0.007], 0.85)
  }
  rc.rect(stairX(6.92), Y(8.6), stairX(10.16), Y(10.0), 'detail', [0.36, 0.52])
  for (let i = 1; i < 12; i += 1) {
    const gx = 6.92 + i * 0.27
    rc.line(P(gx, 8.6), P(gx, 10.0), 'detail', [0.38 + i * 0.007, 0.44 + i * 0.007], 0.85)
  }
  rc.rect(stairX(10.16), Y(6.4), stairX(10.9), Y(10.0), 'detail', [0.38, 0.52])
  rc.line(P(7.1, 7.1), P(10.4, 7.1), 'accent', [0.44, 0.56])
  rc.stroke(`M${X(10.4)} ${Y(7.1)}l-6 -3.5v7z`, 'accent', [0.5, 0.58])

  // Core: shear walls, lift shafts, core stair
  rc.rect(X(20.4), Y(1.0), X(26.6), Y(12.4), 'outline', [0.2, 0.4])
  rc.rect(X(20.8), Y(1.4), X(26.2), Y(12.0), 'detail', [0.24, 0.42])
  rc.hatch(X(20.4), Y(1.0), X(20.8), Y(12.4), [0.36, 0.56], 5)
  rc.hatch(X(26.2), Y(1.0), X(26.6), Y(12.4), [0.36, 0.56], 5)
  rc.hatch(X(20.8), Y(1.0), X(26.2), Y(1.4), [0.36, 0.56], 5)
  rc.hatch(X(20.8), Y(12.0), X(26.2), Y(12.4), [0.36, 0.56], 5)
  rc.rect(X(22.4), Y(2.2), X(24.6), Y(5.4), 'detail', [0.4, 0.52])
  rc.line(P(22.4, 2.2), P(24.6, 5.4), 'detail', [0.44, 0.54], 0.6)
  rc.line(P(24.6, 2.2), P(22.4, 5.4), 'detail', [0.44, 0.54], 0.6)
  rc.rect(X(22.4), Y(6.4), X(24.6), Y(9.6), 'detail', [0.4, 0.52])
  rc.line(P(22.4, 6.4), P(24.6, 9.6), 'detail', [0.44, 0.54], 0.6)
  rc.line(P(24.6, 6.4), P(22.4, 9.6), 'detail', [0.44, 0.54], 0.6)
  for (let i = 0; i < 8; i += 1) {
    const gy = 2.4 + i * 0.35
    rc.line(P(25.0, gy), P(25.9, gy), 'detail', [0.42 + i * 0.01, 0.5 + i * 0.01], 0.8)
  }
  rc.line(P(25.45, 2.4), P(25.45, 5.2), 'accent', [0.48, 0.58])

  // Columns on the grid
  const cols: Pt[] = GRID.x.flatMap((gx) => GRID.y.map((gy) => P(gx, gy)))
  cols.forEach(([cx, cy], index) => {
    rc.rect(cx - 4, cy - 4, cx + 4, cy + 4, 'dim', spread([0.44, 0.6], index, cols.length, 0.7))
    rc.line([cx - 3, cy - 3], [cx + 3, cy + 3], 'dim', [0.48, 0.58], 0.6)
  })

  // Entrance steps
  for (const [i, wy] of [14.55, 15.1, 15.65].entries()) {
    rc.line(P(16.9, wy), P(21.8, wy), 'detail', [0.36 + i * 0.03, 0.46 + i * 0.03], 0.85)
  }
  rc.line(P(16.9, 14), P(16.9, 15.65), 'detail', [0.36, 0.48])
  rc.line(P(21.8, 14), P(21.8, 15.65), 'detail', [0.36, 0.48])
  rc.line(P(19.35, 16.2), P(19.35, 14.7), 'accent', [0.5, 0.62])
  rc.stroke(`M${X(19.35)} ${Y(14.5)}l-4 6h8z`, 'accent', [0.56, 0.64])
  rc.text({ x: X(22.6), y: Y(15.9), text: 'UP', anchor: 'start', tone: 'gold', size: 11 })

  // Dimensions
  rc.line(P(0, 17.2), P(26.6, 17.2), 'dim', [0.58, 0.72])
  for (const wx of [0, 26.6]) {
    rc.line(P(wx, 16.9), P(wx, 17.5), 'dim', [0.56, 0.7])
    rc.line(P(wx - 0.22, 17.42), P(wx + 0.22, 17.08), 'dim', [0.58, 0.72])
  }
  rc.line(P(27.8, 0), P(27.8, 14), 'dim', [0.6, 0.74])
  for (const wy of [0, 14]) {
    rc.line(P(27.5, wy), P(28.1, wy), 'dim', [0.58, 0.72])
    rc.line(P(27.58, wy - 0.22), P(28.02, wy + 0.22), 'dim', [0.6, 0.74])
  }
  rc.text({ x: X(13.3), y: Y(17.2) + 16, text: '26 600', anchor: 'middle', tone: 'muted', size: 12 })
  rc.text({ x: X(28.0), y: Y(7), text: '14 000', anchor: 'middle', rotate: -90, tone: 'muted', size: 12 })
  rc.text({ x: X(13.3), y: Y(13.1), text: 'LOBBY · DOUBLE HEIGHT', anchor: 'middle', tone: 'gold', size: 10 })
  rc.text({ x: X(1.8), y: Y(8.8), text: 'STUDIO', anchor: 'middle', tone: 'muted', size: 10 })

  return { strokes: mapTime(rc.strokes, 0.08, 0.46), labels: rc.labels }
}

/* ----- Section A–A (cut at y = 7.0) ----- */

function buildSection() {
  const rc = createInset()
  const X = (wx: number) => r2(40 + (wx + 4.5) * 13.2)
  const Z = (wz: number) => r2(296 - wz * 12.9)
  const P = (wx: number, wz: number): Pt => [X(wx), Z(wz)]

  // Ground line and datum markers
  rc.line(P(-4.5, 0), P(28, 0), 'outline', [0.0, 0.14])
  const levels: { z: number; label: string }[] = [
    { z: 0, label: '+0.00' },
    { z: 4.35, label: '+4.35' },
    { z: 8.1, label: '+8.10' },
    { z: 11.55, label: '+11.55' },
    { z: 15.0, label: '+15.00' },
    { z: 19.25, label: '+19.25' },
  ]
  levels.forEach((lv, index) => {
    rc.line(P(-4.0, lv.z), P(-2.0, lv.z), 'dim', spread([0.66, 0.84], index, levels.length, 0.7), 0.8)
    rc.stroke(`M${X(-3.3)} ${Z(lv.z)}l-4 -4h8z`, 'dim', spread([0.66, 0.84], index, levels.length, 0.7))
    rc.line(P(27.4, lv.z), P(28.6, lv.z), 'dim', spread([0.66, 0.84], index, levels.length, 0.7), 0.7)
  })

  // Podium / raft
  rc.rect(X(0), Z(0.75), X(26.6), Z(0), 'outline', [0.04, 0.2])
  rc.hatch(X(0), Z(0.75), X(26.6), Z(0), [0.1, 0.34], 7)

  // Left wing: exterior wall and floor
  rc.rect(X(0), Z(8.1), X(0.35), Z(0.75), 'outline', [0.12, 0.3])
  rc.hatch(X(0), Z(8.1), X(0.35), Z(0.75), [0.2, 0.36], 5)
  rc.line(P(0.35, 0.75), P(6.2, 0.75), 'outline', [0.16, 0.3])

  // Columns beyond the cut plane
  for (const [i, gx] of [3.4, 9.6, 15.8].entries()) {
    rc.line(P(gx - 0.24, 0.75), P(gx - 0.24, 15.0), 'detail', [0.2 + i * 0.03, 0.46 + i * 0.03], 0.6)
    rc.line(P(gx + 0.24, 0.75), P(gx + 0.24, 15.0), 'detail', [0.22 + i * 0.03, 0.48 + i * 0.03], 0.6)
  }

  // Mezzanine slab right of the stair void
  rc.rect(X(10.9), Z(4.62), X(20.4), Z(4.35), 'outline', [0.3, 0.46])
  rc.hatch(X(10.9), Z(4.62), X(20.4), Z(4.35), [0.34, 0.52], 5)
  rc.line(P(10.9, 4.35), P(6.2, 4.35), 'guide', [0.36, 0.48], 0.55)

  // Main volume: outer wall, three slabs, roof
  rc.rect(X(-2.6), Z(15.0), X(-2.25), Z(8.4), 'outline', [0.18, 0.4])
  rc.hatch(X(-2.6), Z(15.0), X(-2.25), Z(8.4), [0.3, 0.46], 5)
  rc.rect(X(-2.6), Z(8.4), X(10.9), Z(8.1), 'outline', [0.2, 0.44])
  rc.rect(X(10.9), Z(8.4), X(20.4), Z(8.1), 'outline', [0.24, 0.48])
  rc.hatch(X(-2.6), Z(8.4), X(20.4), Z(8.1), [0.32, 0.52], 6)
  rc.rect(X(-2.4), Z(11.85), X(20.4), Z(11.55), 'outline', [0.26, 0.48])
  rc.hatch(X(-2.4), Z(11.85), X(20.4), Z(11.55), [0.36, 0.54], 6)
  rc.rect(X(-3.4), Z(15.32), X(20.9), Z(15.0), 'outline', [0.3, 0.52])
  rc.hatch(X(-3.4), Z(15.32), X(20.9), Z(15.0), [0.4, 0.58], 6)

  // Glazed screen beyond the cut plane
  rc.line(P(6.2, 0.75), P(6.2, 8.1), 'detail', [0.34, 0.5], 0.7)
  for (const zt of [4.35, 6.25]) rc.line(P(6.2, zt), P(20.4, zt), 'detail', [0.4, 0.56], 0.4)

  // Lobby staircase (two flights and a landing)
  const flight = (x0: number, x1: number, z0: number, z1: number, steps: number, range: Range) => {
    let d = `M${X(x0)} ${Z(z0)}`
    const dx = (x1 - x0) / steps
    const dz = (z1 - z0) / steps
    for (let i = 0; i < steps; i += 1) {
      d += `H${r1(X(x0 + (i + 1) * dx))}V${r1(Z(z0 + (i + 1) * dz))}`
    }
    rc.stroke(d, 'accent', range)
  }
  flight(6.92, 10.16, 0.75, 4.35, 12, [0.34, 0.56])
  rc.line(P(10.16, 4.35), P(10.9, 4.35), 'accent', [0.44, 0.54])
  flight(6.92, 10.16, 8.1, 4.35, 12, [0.4, 0.62])
  rc.line(P(10.9, 4.35), P(10.9, 4.62), 'accent', [0.44, 0.54])

  // Core: walls, cap, floor plates and core stair
  rc.rect(X(20.4), Z(18.9), X(20.8), Z(0.75), 'outline', [0.14, 0.36])
  rc.hatch(X(20.4), Z(18.9), X(20.8), Z(0.75), [0.26, 0.44], 5)
  rc.rect(X(26.2), Z(18.9), X(26.6), Z(0.75), 'outline', [0.16, 0.38])
  rc.hatch(X(26.2), Z(18.9), X(26.6), Z(0.75), [0.28, 0.46], 5)
  rc.rect(X(20.1), Z(19.25), X(26.9), Z(18.9), 'outline', [0.3, 0.48])
  rc.hatch(X(20.1), Z(19.25), X(26.9), Z(18.9), [0.4, 0.56], 5)
  for (const [i, zl] of [4.35, 8.1, 11.55, 15.0].entries()) {
    rc.rect(X(20.8), Z(zl + 0.27), X(26.2), Z(zl), 'detail', [0.34 + i * 0.02, 0.5 + i * 0.02])
  }
  const coreStair: [number, number][] = [
    [22.6, 0.75],
    [25.4, 4.35],
    [22.6, 8.1],
    [25.4, 11.55],
    [22.6, 15.0],
    [25.4, 17.4],
  ]
  rc.stroke(
    `M${coreStair.map(([sx, sz]) => `${X(sx)} ${Z(sz)}`).join('L')}`,
    'accent',
    [0.44, 0.7],
    0.85,
  )
  for (const [i, [sx, sz]] of coreStair.slice(0, -1).entries()) {
    const [nx, nz] = coreStair[i + 1]
    const midZ = (sz + nz) / 2
    rc.line(P(sx, midZ), P(nx, midZ), 'detail', [0.5 + i * 0.03, 0.62 + i * 0.03], 0.45)
  }

  // Height dimension
  rc.line(P(27.9, 0), P(27.9, 19.25), 'dim', [0.62, 0.8])
  for (const wz of [0, 19.25]) {
    rc.line(P(27.6, wz), P(28.2, wz), 'dim', [0.6, 0.78])
    rc.line(P(27.68, wz + 0.24), P(28.12, wz - 0.24), 'dim', [0.62, 0.8])
  }

  const levelLabels: DrawingLabel[] = levels.map((lv, index) => ({
    x: 44,
    y: Z(lv.z) + 4,
    text: lv.label,
    anchor: 'end',
    tone: index === 4 ? 'gold' : 'muted',
    size: 9.5,
  }))
  const labels: DrawingLabel[] = [
    ...levelLabels,
    ...rc.labels,
    { x: X(28.2) + 10, y: Z(9.6), text: '19 250', anchor: 'middle', rotate: -90, tone: 'muted', size: 9.5 },
    { x: X(14.6), y: Z(2.6), text: 'LOBBY', anchor: 'middle', tone: 'muted', size: 10 },
    { x: X(23.6), y: Z(18.35), text: 'CORE', anchor: 'middle', tone: 'muted', size: 10 },
  ]
  return { strokes: mapTime(rc.strokes, 0.26, 0.44), labels }
}

/* ----- South elevation ----- */

function buildElevation() {
  const rc = createInset()
  const X = (wx: number) => r2(150 + (wx + 4.2) * 13.4)
  const Z = (wz: number) => r2(282 - wz * 11.8)
  const P = (wx: number, wz: number): Pt => [X(wx), Z(wz)]

  // Ground line
  rc.line(P(-4.2, 0), P(28.2, 0), 'outline', [0, 0.14])

  // Podium and steps
  rc.rect(X(0), Z(0.75), X(26.6), Z(0), 'outline', [0.04, 0.2])
  for (const [i, [top, front]] of [[0.52, 14.55], [0.34, 15.1], [0.17, 15.65]].entries()) {
    rc.rect(X(16.9), Z(top), X(21.8), Z(0), 'detail', [0.1 + i * 0.03, 0.26 + i * 0.03])
    rc.line(P(16.9, top), P(21.8, top), 'detail', [0.12 + i * 0.03, 0.28 + i * 0.03], 0.85)
    void front
  }

  // Left wing
  rc.rect(X(0), Z(8.1), X(6.2), Z(0.75), 'outline', [0.1, 0.3])
  for (const [i, win] of OPENINGS.wingWindows.entries()) {
    rc.rect(X(win.x[0]), Z(win.z[1]), X(win.x[1]), Z(win.z[0]), 'detail', [0.2 + i * 0.04, 0.36 + i * 0.04])
    rc.line(P((win.x[0] + win.x[1]) / 2, win.z[0]), P((win.x[0] + win.x[1]) / 2, win.z[1]), 'detail', [0.24 + i * 0.04, 0.38 + i * 0.04], 0.7)
  }
  for (let i = 1; i < 4; i += 1) {
    const gx = (6.2 * i) / 4
    rc.line(P(gx, 0.75), P(gx, 8.1), 'detail', [0.14 + i * 0.02, 0.3 + i * 0.02], 0.22)
  }

  // Glazed lobby
  rc.rect(X(6.2), Z(8.1), X(20.4), Z(0.75), 'outline', [0.14, 0.34])
  for (let i = 0; i <= 10; i += 1) {
    const gx = 6.2 + ((20.4 - 6.2) * i) / 10
    rc.line(P(gx, 0.75), P(gx, 8.1), 'detail', [0.18 + i * 0.01, 0.36 + i * 0.01], 0.6)
  }
  for (const zt of [4.35, 6.25]) rc.line(P(6.2, zt), P(20.4, zt), 'detail', [0.26, 0.44], 0.5)
  rc.rect(X(16.2), Z(3.9), X(18.2), Z(0.75), 'outline', [0.24, 0.4])
  rc.line(P(17.2, 0.75), P(17.2, 3.9), 'detail', [0.28, 0.4], 0.8)

  // Main volume, ribbons and roof
  rc.rect(X(-2.6), Z(15.0), X(20.4), Z(8.1), 'outline', [0.16, 0.4])
  rc.rect(X(-3.4), Z(15.32), X(20.9), Z(15.0), 'outline', [0.24, 0.42])
  for (const [i, open] of [OPENINGS.ribbonLow, OPENINGS.ribbonHigh].entries()) {
    rc.rect(X(open.x[0]), Z(open.z[1]), X(open.x[1]), Z(open.z[0]), 'outline', [0.3 + i * 0.08, 0.5 + i * 0.08])
    const bays = 11
    for (let k = 1; k < bays; k += 1) {
      const gx = open.x[0] + ((open.x[1] - open.x[0]) * k) / bays
      rc.line(P(gx, open.z[0]), P(gx, open.z[1]), 'detail', [0.36 + i * 0.08 + k * 0.006, 0.48 + i * 0.08 + k * 0.006], 0.75)
    }
  }
  for (let i = 1; i < 12; i += 1) {
    const gx = -2.6 + ((20.4 + 2.6) * i) / 12
    rc.line(P(gx, 8.5), P(gx, 14.8), 'detail', [0.2 + i * 0.012, 0.34 + i * 0.012], 0.2)
  }
  rc.line(P(-2.6, 8.42), P(20.4, 8.42), 'guide', [0.28, 0.44], 0.6)

  // Balcony
  rc.rect(X(-2.6), Z(9.5), X(1.4), Z(8.38), 'detail', [0.36, 0.5])
  rc.line(P(-2.6, 9.5), P(1.4, 9.5), 'outline', [0.36, 0.5])
  rc.rect(X(-1.6), Z(10.9), X(0.8), Z(8.42), 'detail', [0.34, 0.48])
  rc.line(P(-0.4, 8.42), P(-0.4, 10.9), 'detail', [0.38, 0.48], 0.7)

  // Core tower
  rc.rect(X(20.4), Z(18.9), X(26.6), Z(0.75), 'outline', [0.2, 0.44])
  rc.rect(X(20.1), Z(19.25), X(26.9), Z(18.9), 'outline', [0.3, 0.48])
  rc.rect(X(OPENINGS.coreSlotV.x[0]), Z(OPENINGS.coreSlotV.z[1]), X(OPENINGS.coreSlotV.x[1]), Z(OPENINGS.coreSlotV.z[0]), 'outline', [0.36, 0.5])
  rc.rect(X(OPENINGS.coreSlotH.x[0]), Z(OPENINGS.coreSlotH.z[1]), X(OPENINGS.coreSlotH.x[1]), Z(OPENINGS.coreSlotH.z[0]), 'outline', [0.38, 0.52])
  for (let i = 1; i < 21; i += 1) {
    const gz = 1.4 + i * 0.85
    rc.line(P(20.4, gz), P(26.6, gz), 'detail', [0.32 + (i % 5) * 0.02, 0.46 + (i % 5) * 0.02], 0.28)
  }
  for (const gx of [22.1, 24.6]) rc.line(P(gx, 0.75), P(gx, 18.9), 'detail', [0.34, 0.5], 0.25)

  // Warm light line under the cantilever
  rc.line(P(-2.6, 8.06), P(20.4, 8.06), 'accent', [0.62, 0.8])

  // Levels, dimensions
  const levels = [0, 4.35, 8.1, 11.55, 15.0, 19.25]
  levels.forEach((lz, index) => {
    rc.line(P(-4.2, lz), P(-2.9, lz), 'dim', spread([0.68, 0.86], index, levels.length, 0.7), 0.8)
    rc.text({ x: 84, y: Z(lz) + 4, text: `${lz === 0 ? '+0.00' : `+${lz.toFixed(2)}`}`, anchor: 'end', tone: 'muted', size: 11 })
  })
  rc.line(P(-2.6, 21.2), P(26.6, 21.2), 'dim', [0.7, 0.86])
  for (const gx of [-2.6, 26.6]) {
    rc.line(P(gx, 20.6), P(gx, 21.8), 'dim', [0.68, 0.84])
    rc.line(P(gx - 0.5, 20.7), P(gx + 0.5, 21.7), 'dim', [0.7, 0.86])
  }
  rc.line(P(29.2, 0), P(29.2, 19.25), 'dim', [0.72, 0.88])
  for (const lz of [0, 19.25]) {
    rc.line(P(28.4, lz), P(30.0, lz), 'dim', [0.7, 0.86])
    rc.line(P(28.7, lz + 0.6), P(29.7, lz - 0.6), 'dim', [0.72, 0.88])
  }

  const labels: DrawingLabel[] = [
    ...rc.labels,
    { x: (X(-2.6) + X(26.6)) / 2, y: Z(21.2) + 16, text: '29 200', anchor: 'middle', tone: 'muted', size: 11 },
    { x: X(29.2) + 12, y: Z(9.6), text: '19 250', anchor: 'middle', rotate: -90, tone: 'muted', size: 11 },
    { x: X(-0.9), y: Z(12.2), text: 'LIMESTONE', anchor: 'middle', tone: 'gold', size: 10 },
    { x: X(13.2), y: Z(3.2), text: 'CURTAIN WALL', anchor: 'middle', tone: 'muted', size: 10 },
    { x: X(23.5), y: Z(6.2), text: 'CONCRETE', anchor: 'middle', tone: 'muted', size: 10 },
  ]
  return { strokes: mapTime(rc.strokes, 0.44, 0.4), labels }
}

export const CAD = {
  plan: buildPlan(),
  section: buildSection(),
  elevation: buildElevation(),
}

/* ------------------------------------------------------------------ *
 * Ground grid (used by structure + BIM frames)
 * ------------------------------------------------------------------ */

export const SITE_GRID: { a: Pt; b: Pt }[] = (() => {
  const lines: { a: Pt; b: Pt }[] = []
  const xr: [number, number] = [-8.5, 31.5]
  const yr: [number, number] = [-1.5, 22.5]
  const step = 2.5
  for (let gx = xr[0]; gx <= xr[1] + 0.01; gx += step) lines.push({ a: project(gx, yr[0], 0), b: project(gx, yr[1], 0) })
  for (let gy = yr[0]; gy <= yr[1] + 0.01; gy += step) lines.push({ a: project(xr[0], gy, 0), b: project(xr[1], gy, 0) })
  return lines
})()

/** Plan footprint lines glowing on the ground where the model rises from the drawing. */
export const FOOTPRINT_LINES: { d: string; range: Range }[] = [
  { d: topQuad(0.01, 0, 26.6, 0, 14), range: [0, 0.5] },
  { d: topQuad(0.01, 6.2, 20.4, 2.6, 11.6), range: [0.08, 0.6] },
  { d: topQuad(0.01, 6.2, 10.9, 6.4, 10.0), range: [0.14, 0.66] },
  { d: topQuad(0.01, 20.4, 26.6, 1.0, 12.4), range: [0.2, 0.72] },
]

/** Structural grid axes projected on the ground for the structure frame. */
export const STRUCT_GRID_AXES: { a: Pt; b: Pt; label: string; at: Pt }[] = (() => {
  const axes: { a: Pt; b: Pt; label: string; at: Pt }[] = []
  GRID.x.forEach((gx, i) => {
    const a = project(gx, 0.4, 0)
    const b = project(gx, 17.6, 0)
    axes.push({ a, b, label: 'ABCD'[i], at: b })
  })
  GRID.y.forEach((gy, j) => {
    const a = project(-3.6, gy, 0)
    const b = project(29.0, gy, 0)
    axes.push({ a, b, label: `${j + 1}`, at: b })
  })
  return axes
})()
