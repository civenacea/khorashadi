'use client'

import { motion, useMotionValueEvent, useTransform, type MotionValue } from 'framer-motion'
import { memo, useEffect, useRef, type CSSProperties, type ReactNode } from 'react'
import { cn } from '@/lib/utils'
import {
  ARCH_BOXES,
  AXO_VIEW,
  B,
  CAD,
  COLUMN_BOXES,
  FOOTPRINT_LINES,
  OPENINGS,
  PODIUM,
  POOL_COPING,
  POOL_WATER,
  SITE_GRID,
  SKETCH_HATCH,
  SKETCH_LABELS,
  SKETCH_STROKES,
  STRUCT,
  STRUCT_GRID_AXES,
  boxPaths,
  frontQuad,
  project,
  topQuad,
  type Box,
  type DrawKind,
  type DrawingLabel,
  type Pt,
  type Role,
  type Stroke,
} from './geometry'

type Range = readonly [number, number]
interface SceneProps {
  progress: MotionValue<number>
  /** Camera zoom, applied to the SVG viewBox so text and strokes scale together. */
  zoom?: MotionValue<number>
}

const P = project
const seg = (a: Pt, b: Pt) => `M${a[0]} ${a[1]}L${b[0]} ${b[1]}`

/* ------------------------------------------------------------------ *
 * CSS-variable driven progress: one `--p` per scene, every stroke reads
 * `--from` / `--inv` to derive its own reveal. No per-path JS.
 * ------------------------------------------------------------------ */

function useSceneProgress(progress: MotionValue<number>, zoom?: MotionValue<number>) {
  const ref = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    el.style.setProperty('--p', progress.get().toFixed(4))
    if (zoom) {
      const scale = zoom.get()
      const w = AXO_VIEW.w / scale
      const h = AXO_VIEW.h / scale
      el.setAttribute('viewBox', `${(AXO_VIEW.w - w) / 2} ${(AXO_VIEW.h - h) / 2} ${w.toFixed(2)} ${h.toFixed(2)}`)
    }
  }, [progress, zoom])

  useMotionValueEvent(progress, 'change', (value) => {
    ref.current?.style.setProperty('--p', value.toFixed(4))
  })

  useMotionValueEvent(zoom ?? progress, 'change', (value) => {
    const el = ref.current
    if (!el || !zoom) return
    const w = AXO_VIEW.w / value
    const h = AXO_VIEW.h / value
    el.setAttribute('viewBox', `${(AXO_VIEW.w - w) / 2} ${(AXO_VIEW.h - h) / 2} ${w.toFixed(2)} ${h.toFixed(2)}`)
  })

  return ref
}

const span = (from: number, to: number) =>
  ({ '--from': from, '--inv': 1 / Math.max(to - from, 0.0001) }) as CSSProperties

const rootStyle = { '--p': 0 } as CSSProperties

interface StrokeStyle {
  className: string
  width: number
  opacity?: number
}

function StrokeList({ strokes, styles }: { strokes: Stroke[]; styles: Record<DrawKind, StrokeStyle> }) {
  return (
    <>
      {strokes.map((stroke, index) => {
        const style = styles[stroke.kind]
        return (
          <path
            key={index}
            d={stroke.d}
            pathLength={1}
            fill="none"
            vectorEffect="non-scaling-stroke"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={cn('ci-draw', style.className)}
            strokeWidth={style.width}
            strokeOpacity={stroke.opacity ?? style.opacity ?? 1}
            style={span(stroke.from, stroke.to)}
          />
        )
      })}
    </>
  )
}

function SceneLabel({
  label,
  className,
  style,
  boost = 1,
}: {
  label: DrawingLabel
  className?: string
  style?: CSSProperties
  boost?: number
}) {
  const letters = /[A-Za-z]/.test(label.text)
  return (
    <text
      x={label.x}
      y={label.y}
      textAnchor={label.anchor ?? 'start'}
      transform={label.rotate ? `rotate(${label.rotate} ${label.x} ${label.y})` : undefined}
      className={cn(
        letters ? 'font-serif' : 'font-mono',
        label.tone === 'muted' ? 'fill-ivory/55' : label.tone === 'ivory' ? 'fill-ivory/85' : 'fill-gold-light',
        className,
      )}
      style={{ fontSize: (label.size ?? 13) * boost, letterSpacing: letters ? '0.13em' : '0.07em', ...style }}
    >
      {label.text}
    </text>
  )
}

/* ------------------------------------------------------------------ *
 * Filled axonometric volumes
 * ------------------------------------------------------------------ */

type Tone = readonly [string, string]
interface Swatch {
  top: Tone
  front: Tone
  right: Tone
}
type Palette = Partial<Record<Role, Swatch>>
const SIDES = ['top', 'front', 'right'] as const

function AxoDefs({ prefix, palette }: { prefix: string; palette: Palette }) {
  return (
    <>
      {(Object.keys(palette) as Role[]).map((role) => {
        const swatch = palette[role] as Swatch
        return SIDES.map((side) => (
          <linearGradient key={`${prefix}-${role}-${side}`} id={`${prefix}-${role}-${side}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={swatch[side][0]} />
            <stop offset="1" stopColor={swatch[side][1]} />
          </linearGradient>
        ))
      })}
    </>
  )
}

function BoxFaces({
  box,
  prefix,
  opacity = 1,
  stroke = 'rgba(228,204,158,0.34)',
  strokeWidth = 0.8,
}: {
  box: Box
  prefix: string
  opacity?: number
  stroke?: string
  strokeWidth?: number
}) {
  const faces = boxPaths(box)
  return (
    <g opacity={opacity}>
      <path d={faces.right} fill={`url(#${prefix}-${box.role}-right)`} />
      <path d={faces.front} fill={`url(#${prefix}-${box.role}-front)`} />
      <path d={faces.top} fill={`url(#${prefix}-${box.role}-top)`} />
      <g fill="none" stroke={stroke} strokeWidth={strokeWidth} vectorEffect="non-scaling-stroke" strokeLinejoin="round">
        <path d={faces.right} />
        <path d={faces.front} />
        <path d={faces.top} />
      </g>
    </g>
  )
}

function stagger(count: number, from: number, to: number, share = 0.42): Range[] {
  const width = (to - from) * share
  const stepCount = Math.max(1, count - 1)
  return Array.from({ length: count }, (_, i) => {
    const start = from + ((to - from - width) * i) / stepCount
    return [start, start + width] as Range
  })
}

const findBox = (id: string): Box => {
  const box = [...ARCH_BOXES, ...PODIUM, ...COLUMN_BOXES, ...STRUCT.level3.beams, ...STRUCT.level3.slabs].find((b) => b.id === id)
  if (!box) throw new Error(`Unknown box: ${id}`)
  return box
}

/* ------------------------------------------------------------------ *
 * Frame 01 — the hand sketch
 * ------------------------------------------------------------------ */

const SKETCH_STYLES: Record<DrawKind, StrokeStyle> = {
  outline: { className: 'stroke-ivory', width: 1.65, opacity: 0.92 },
  detail: { className: 'stroke-ivory', width: 0.95, opacity: 0.52 },
  guide: { className: 'stroke-gold', width: 0.7, opacity: 0.55 },
  dim: { className: 'stroke-gold-light', width: 0.85, opacity: 0.82 },
  accent: { className: 'stroke-gold-light', width: 2.4 },
  hatch: { className: 'stroke-ivory', width: 0.6, opacity: 0.35 },
}

const SKETCH_LED = seg(P(B.x.blockL, B.y.blockF, B.z.l3 - 0.06), P(B.x.glassR, B.y.blockF, B.z.l3 - 0.06))

function SketchSceneImpl({ progress, zoom }: SceneProps) {
  const ref = useSceneProgress(progress, zoom)

  return (
    <svg
      ref={ref}
      viewBox="0 0 1200 800"
      preserveAspectRatio="xMidYMid meet"
      className="h-full w-full overflow-visible"
      style={rootStyle}
      direction="ltr"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="sk-halo" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#c6a66b" stopOpacity="0.14" />
          <stop offset="0.55" stopColor="#80633d" stopOpacity="0.06" />
          <stop offset="1" stopColor="#80633d" stopOpacity="0" />
        </radialGradient>
        <pattern id="sk-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <path d="M0 0V7" stroke="#f0ebdd" strokeOpacity="0.22" strokeWidth="0.8" />
        </pattern>
        <filter id="sk-glow" x="-20%" y="-500%" width="140%" height="1100%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>

      <ellipse cx="600" cy="430" rx="460" ry="270" fill="url(#sk-halo)" />

      {SKETCH_HATCH.map((hatch, index) => (
        <path key={index} d={hatch.d} fill="url(#sk-hatch)" className="ci-fade-in" style={span(hatch.range[0], hatch.range[1])} />
      ))}

      <StrokeList strokes={SKETCH_STROKES} styles={SKETCH_STYLES} />

      <g className="ci-fade-in" style={span(0.86, 0.98)}>
        <path d={SKETCH_LED} fill="none" stroke="#f2dfb9" strokeWidth="7" strokeOpacity="0.55" strokeLinecap="round" filter="url(#sk-glow)" />
        <path d={SKETCH_LED} fill="none" stroke="#ffe9bd" strokeWidth="1.7" strokeLinecap="round" />
      </g>

      {SKETCH_LABELS.map((label, index) => (
        <SceneLabel
          key={label.text}
          label={label}
          className="ci-fade-in"
          style={span(0.8 + index * 0.012, 0.9 + index * 0.012)}
        />
      ))}

      {/* North mark */}
      <g className="ci-fade-in" style={span(0.84, 0.95)}>
        <circle cx="1118" cy="676" r="19" fill="none" stroke="#d7bd8b" strokeOpacity="0.55" vectorEffect="non-scaling-stroke" />
        <path d="M1118 660L1123 686L1118 681L1113 686Z" fill="#d7bd8b" />
        <text x="1118" y="652" textAnchor="middle" className="fill-gold-light font-serif" style={{ fontSize: 11, letterSpacing: '0.18em' }}>
          N
        </text>
      </g>
    </svg>
  )
}

export const SketchScene = memo(SketchSceneImpl)

/* ------------------------------------------------------------------ *
 * Frame 02 — the CAD sheet: plan, section and south elevation
 * ------------------------------------------------------------------ */

const CAD_STYLES: Record<DrawKind, StrokeStyle> = {
  outline: { className: 'stroke-gold-light', width: 1.15, opacity: 0.92 },
  detail: { className: 'stroke-gold', width: 0.7, opacity: 0.62 },
  guide: { className: 'stroke-gold-deep', width: 0.6, opacity: 0.62 },
  dim: { className: 'stroke-gold-light', width: 0.7, opacity: 0.8 },
  accent: { className: 'stroke-ivory', width: 1.9 },
  hatch: { className: 'stroke-gold', width: 0.55, opacity: 0.4 },
}

function SheetInset({
  x,
  y,
  w,
  h,
  vw,
  vh,
  title,
  scale,
  range,
  children,
}: {
  x: number
  y: number
  w: number
  h: number
  vw: number
  vh: number
  title: string
  scale: string
  range: Range
  children: ReactNode
}) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        fill="#0b0a08"
        fillOpacity="0.74"
        stroke="#c6a66b"
        strokeOpacity="0.3"
        vectorEffect="non-scaling-stroke"
        className="ci-fade-in"
        style={span(range[0], range[0] + 0.05)}
      />
      <svg x={x} y={y} width={w} height={h} viewBox={`0 0 ${vw} ${vh}`} preserveAspectRatio="xMidYMid meet">
        <g className="ci-fade-in" style={span(range[0], range[0] + 0.07)}>
          <text x="12" y="19" className="fill-gold-light font-serif" style={{ fontSize: 14, letterSpacing: '0.16em' }}>
            {title}
          </text>
          <text x={vw - 18} y="19" textAnchor="end" className="fill-ivory/50 font-mono" style={{ fontSize: 12 }}>
            {scale}
          </text>
        </g>
        {children}
      </svg>
    </g>
  )
}

const TITLE_ROWS: [string, string][] = [
  ['PROJECT', 'KANT HOUSE — 4-STOREY RESIDENCE'],
  ['OWNER', 'SEYED ALI KHORASHADIZADEH'],
  ['DRAWING', 'GENERAL ARRANGEMENT'],
  ['SCALE', '1:100 · 1:150'],
  ['STATUS', 'ISSUED FOR REVIEW · REV A'],
  ['SHEET', 'A-02'],
]

function CadSceneImpl({ progress, zoom }: SceneProps) {
  const ref = useSceneProgress(progress, zoom)

  return (
    <svg
      ref={ref}
      viewBox="0 0 1200 800"
      preserveAspectRatio="xMidYMid meet"
      className="h-full w-full overflow-visible"
      style={rootStyle}
      direction="ltr"
      aria-hidden="true"
    >
      <defs>
        <pattern id="cad-grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M40 0H0V40" fill="none" stroke="#c6a66b" strokeOpacity="0.075" strokeWidth="1" />
        </pattern>
        <radialGradient id="cad-halo" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#c6a66b" stopOpacity="0.1" />
          <stop offset="1" stopColor="#c6a66b" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect x="0" y="0" width="1200" height="800" fill="url(#cad-grid)" className="ci-fade-in" style={span(0, 0.07)} />
      <ellipse cx="600" cy="380" rx="520" ry="330" fill="url(#cad-halo)" className="ci-fade-in" style={span(0.02, 0.16)} />

      <rect
        x="14"
        y="14"
        width="1172"
        height="772"
        fill="none"
        stroke="#c6a66b"
        strokeOpacity="0.34"
        pathLength={1}
        vectorEffect="non-scaling-stroke"
        className="ci-draw"
        style={span(0, 0.1)}
      />

      <g className="ci-fade-in" style={span(0.03, 0.12)}>
        <text x="32" y="40" className="fill-gold-light font-mono" style={{ fontSize: 11, letterSpacing: '0.15em' }}>
          DWG 02 · AUTOCAD WORKING DRAWINGS
        </text>
        <text x="1168" y="40" textAnchor="end" className="fill-ivory/55 font-serif" style={{ fontSize: 11, letterSpacing: '0.16em' }}>
          KANT HOUSE · FLOOR PLAN · SECTION A–A · SOUTH ELEVATION
        </text>
      </g>

      <SheetInset x={36} y={56} w={560} h={330} vw={560} vh={330} title="GROUND FLOOR PLAN" scale="1:100" range={[0.06, 0.54]}>
        <StrokeList strokes={CAD.plan.strokes} styles={CAD_STYLES} />
        {CAD.plan.labels.map((label, index) => (
          <SceneLabel
            key={`${label.text}-${index}`}
            label={label}
            boost={1.2}
            className="ci-fade-in"
            style={span(0.42 + index * 0.006, 0.52 + index * 0.008)}
          />
        ))}
      </SheetInset>

      <SheetInset x={614} y={56} w={520} h={330} vw={520} vh={330} title="SECTION A–A" scale="1:100" range={[0.24, 0.68]}>
        <StrokeList strokes={CAD.section.strokes} styles={CAD_STYLES} />
        {CAD.section.labels.map((label, index) => (
          <SceneLabel
            key={`${label.text}-${index}`}
            label={label}
            boost={1.2}
            className="ci-fade-in"
            style={span(0.56 + index * 0.006, 0.66 + index * 0.008)}
          />
        ))}
      </SheetInset>

      <SheetInset x={36} y={404} w={742} h={330} vw={740} vh={330} title="SOUTH ELEVATION" scale="1:150" range={[0.42, 0.86]}>
        <StrokeList strokes={CAD.elevation.strokes} styles={CAD_STYLES} />
        {CAD.elevation.labels.map((label, index) => (
          <SceneLabel
            key={`${label.text}-${index}`}
            label={label}
            boost={1.2}
            className="ci-fade-in"
            style={span(0.74 + index * 0.006, 0.84 + index * 0.008)}
          />
        ))}
      </SheetInset>

      <SheetInset x={796} y={404} w={368} h={330} vw={368} vh={330} title="TITLE BLOCK" scale="A3 · 1:100" range={[0.76, 0.96]}>
        {TITLE_ROWS.map(([key, value], index) => (
          <g key={key}>
            {index > 0 && (
              <line
                x1="12"
                x2="356"
                y1={44 + index * 44}
                y2={44 + index * 44}
                stroke="#c6a66b"
                strokeOpacity="0.28"
                pathLength={1}
                vectorEffect="non-scaling-stroke"
                className="ci-draw"
                style={span(0.78 + index * 0.018, 0.86 + index * 0.018)}
              />
            )}
            <g className="ci-fade-in" style={span(0.8 + index * 0.018, 0.9 + index * 0.018)}>
              <text x="14" y={62 + index * 44} className="fill-ivory/50 font-mono" style={{ fontSize: 10.5, letterSpacing: '0.16em' }}>
                {key}
              </text>
              <text x="14" y={83 + index * 44} className="fill-gold-light font-serif" style={{ fontSize: 15, letterSpacing: '0.06em' }}>
                {value}
              </text>
            </g>
          </g>
        ))}
      </SheetInset>
    </svg>
  )
}

export const CadScene = memo(CadSceneImpl)

/* ------------------------------------------------------------------ *
 * Frame 03 — Revit BIM model rising from the plan
 * ------------------------------------------------------------------ */

const BIM_PALETTE: Palette = {
  stone: { top: ['#f1e7d2', '#d8c7a5'], front: ['#e0d2b6', '#b7a27c'], right: ['#a8967a', '#6c5c43'] },
  paving: { top: ['#c7b99c', '#978970'], front: ['#93876f', '#625844'], right: ['#6f6554', '#3f382b'] },
  concrete: { top: ['#d9cfbb', '#b3a58a'], front: ['#bcae95', '#8a7c64'], right: ['#8a7e6a', '#544b3c'] },
  core: { top: ['#e4d9c4', '#bcab8c'], front: ['#cdbfa5', '#998a70'], right: ['#968872', '#5c5240'] },
  roof: { top: ['#e9dfca', '#c2b293'], front: ['#cfc1a8', '#9b8b71'], right: ['#998b74', '#5f5543'] },
  balcony: { top: ['#e9dfca', '#c2b293'], front: ['#cfc1a8', '#9b8b71'], right: ['#998b74', '#5f5543'] },
  glass: { top: ['#f0dab0', '#c2a46c'], front: ['#dfc28c', '#96794a'], right: ['#b09464', '#665233'] },
  column: { top: ['#f6e8ca', '#d8c092'], front: ['#e7cfa5', '#b09563'], right: ['#baa178', '#75603e'] },
}

const BIM_SEQUENCE: { box: Box; range: Range }[] = (() => {
  const sequence: { box: Box; range: Range }[] = []
  const podiumRanges: Range[] = [
    [0.0, 0.08],
    [0.02, 0.08],
    [0.03, 0.09],
    [0.04, 0.1],
  ]
  PODIUM.forEach((box, index) => sequence.push({ box, range: podiumRanges[index] }))

  const interior = COLUMN_BOXES.filter((box) => box.y[1] < 12.5)
  const exterior = COLUMN_BOXES.filter((box) => box.y[1] >= 12.5)
  const interiorRanges = stagger(interior.length, 0.08, 0.24)
  interior.forEach((box, index) => sequence.push({ box, range: interiorRanges[index] }))

  sequence.push({ box: findBox('left-wing'), range: [0.14, 0.3] })
  sequence.push({ box: findBox('glass-base'), range: [0.2, 0.36] })

  const exteriorRanges = stagger(exterior.length, 0.1, 0.26)
  exterior.forEach((box, index) => sequence.push({ box, range: exteriorRanges[index] }))

  sequence.push({ box: findBox('main-block'), range: [0.26, 0.46] })
  sequence.push({ box: findBox('roof-cap'), range: [0.42, 0.54] })
  sequence.push({ box: findBox('balcony'), range: [0.46, 0.58] })
  sequence.push({ box: findBox('balcony-glass'), range: [0.52, 0.64] })
  sequence.push({ box: findBox('core'), range: [0.14, 0.36] })
  sequence.push({ box: findBox('core-cap'), range: [0.34, 0.44] })
  return sequence
})()

const BIM_LEVEL_TAGS = [
  { z: 15.3, text: '+15.00 ROOF' },
  { z: 11.55, text: '+11.55 LEVEL 04' },
  { z: 8.4, text: '+8.10 LEVEL 03' },
  { z: 0.75, text: '+0.00 LEVEL 01' },
]

function BimSceneImpl({ progress, zoom }: SceneProps) {
  const ref = useSceneProgress(progress, zoom)

  const ribbons = [OPENINGS.ribbonLow, OPENINGS.ribbonHigh].map((open) => ({
    frame: frontQuad(B.y.blockF, open.x[0] - 0.09, open.x[1] + 0.09, open.z[0] - 0.09, open.z[1] + 0.09),
    glass: frontQuad(B.y.blockF, open.x[0], open.x[1], open.z[0], open.z[1]),
    mullions: Array.from({ length: 11 }, (_, i) => {
      const gx = open.x[0] + ((open.x[1] - open.x[0]) * (i + 1)) / 12
      return seg(P(gx, B.y.blockF, open.z[0]), P(gx, B.y.blockF, open.z[1]))
    }).join(''),
  }))

  const slots = [
    { x: OPENINGS.coreSlotV.x, z: OPENINGS.coreSlotV.z },
    { x: OPENINGS.coreSlotH.x, z: OPENINGS.coreSlotH.z },
  ].map((slot) => ({
    frame: frontQuad(B.y.coreF, slot.x[0] - 0.09, slot.x[1] + 0.09, slot.z[0] - 0.09, slot.z[1] + 0.09),
    glass: frontQuad(B.y.coreF, slot.x[0], slot.x[1], slot.z[0], slot.z[1]),
  }))

  return (
    <svg
      ref={ref}
      viewBox="0 0 1200 800"
      preserveAspectRatio="xMidYMid meet"
      className="h-full w-full overflow-visible"
      style={rootStyle}
      direction="ltr"
      aria-hidden="true"
    >
      <defs>
        <AxoDefs prefix="bim" palette={BIM_PALETTE} />
        <radialGradient id="bim-halo" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#e2c48d" stopOpacity="0.16" />
          <stop offset="0.6" stopColor="#c6a66b" stopOpacity="0.05" />
          <stop offset="1" stopColor="#c6a66b" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx="610" cy="440" rx="470" ry="290" fill="url(#bim-halo)" />

      {/* Plan grid and footprint glowing on the ground */}
      <g className="ci-fade-in" style={span(0.0, 0.1)} fill="none" stroke="#c6a66b" strokeOpacity="0.16" strokeWidth="0.8">
        {SITE_GRID.map((line, index) => (
          <path key={index} d={seg(line.a, line.b)} vectorEffect="non-scaling-stroke" />
        ))}
      </g>
      {FOOTPRINT_LINES.map((line, index) => (
        <path
          key={index}
          d={line.d}
          fill="none"
          stroke="#e2c995"
          strokeWidth="1.5"
          strokeOpacity="0.8"
          strokeLinejoin="round"
          pathLength={1}
          vectorEffect="non-scaling-stroke"
          className="ci-draw"
          style={span(line.range[0], line.range[1])}
        />
      ))}

      {BIM_SEQUENCE.map(({ box, range }) => (
        <g key={box.id} className="ci-grow" style={span(range[0], range[1])}>
          <BoxFaces box={box} prefix="bim" opacity={box.role === 'glass' ? 0.46 : 1} stroke="rgba(255,240,214,0.5)" strokeWidth={0.9} />
        </g>
      ))}

      {/* Windows and openings developing in the walls */}
      <g className="ci-fade-in" style={span(0.62, 0.88)}>
        {ribbons.map((ribbon, index) => (
          <g key={index}>
            <path d={ribbon.frame} fill="#3a2d1e" stroke="#f0dcb4" strokeOpacity="0.65" strokeWidth="0.9" vectorEffect="non-scaling-stroke" />
            <path d={ribbon.glass} fill="#e7c98f" fillOpacity="0.5" />
            <path d={ribbon.mullions} fill="none" stroke="#5d492e" strokeWidth="1.5" strokeOpacity="0.85" vectorEffect="non-scaling-stroke" />
          </g>
        ))}
        {slots.map((slot, index) => (
          <g key={index}>
            <path d={slot.frame} fill="#3a2d1e" stroke="#f0dcb4" strokeOpacity="0.65" strokeWidth="0.9" vectorEffect="non-scaling-stroke" />
            <path d={slot.glass} fill="#e7c98f" fillOpacity="0.55" />
          </g>
        ))}
        {OPENINGS.wingWindows.map((win, index) => (
          <path
            key={index}
            d={frontQuad(B.y.wingF, win.x[0], win.x[1], win.z[0], win.z[1])}
            fill="#d9b77c"
            fillOpacity="0.55"
            stroke="#f0dcb4"
            strokeOpacity="0.55"
            strokeWidth="0.8"
            vectorEffect="non-scaling-stroke"
          />
        ))}
        <path
          d={frontQuad(B.y.glassF, OPENINGS.lobbyDoor.x[0], OPENINGS.lobbyDoor.x[1], OPENINGS.lobbyDoor.z[0], OPENINGS.lobbyDoor.z[1])}
          fill="none"
          stroke="#f6e6c4"
          strokeOpacity="0.75"
          strokeWidth="1.6"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d={seg(P((OPENINGS.lobbyDoor.x[0] + OPENINGS.lobbyDoor.x[1]) / 2, B.y.glassF, OPENINGS.lobbyDoor.z[0]), P((OPENINGS.lobbyDoor.x[0] + OPENINGS.lobbyDoor.x[1]) / 2, B.y.glassF, OPENINGS.lobbyDoor.z[1]))}
          fill="none"
          stroke="#f6e6c4"
          strokeOpacity="0.7"
          strokeWidth="1.2"
          vectorEffect="non-scaling-stroke"
        />
      </g>

      {/* Level tags */}
      {BIM_LEVEL_TAGS.map((tag, index) => {
        const anchor = P(B.x.blockL - 1.2, B.y.blockF, tag.z)
        return (
          <g key={tag.text} className="ci-fade-in" style={span(0.68 + index * 0.03, 0.8 + index * 0.03)}>
            <path d={seg(anchor, [anchor[0] - 30, anchor[1]])} fill="none" stroke="#d7bd8b" strokeOpacity="0.6" strokeWidth="0.9" vectorEffect="non-scaling-stroke" />
            <circle cx={anchor[0]} cy={anchor[1]} r="2.2" fill="#e2c995" />
            <text x={anchor[0] - 36} y={anchor[1] + 4} textAnchor="end" className="fill-gold-light font-mono" style={{ fontSize: 11, letterSpacing: '0.08em' }}>
              {tag.text}
            </text>
          </g>
        )
      })}
    </svg>
  )
}

export const BimScene = memo(BimSceneImpl)

/* ------------------------------------------------------------------ *
 * Frame 04 — exposed structural frame
 * ------------------------------------------------------------------ */

const STRUCT_PALETTE: Palette = {
  foundation: { top: ['#a3977f', '#6b5f4b'], front: ['#7d715e', '#494034'], right: ['#5c5243', '#2e2820'] },
  slab: { top: ['#bcae95', '#806f58'], front: ['#93856f', '#574c3c'], right: ['#6b6050', '#342e25'] },
  beam: { top: ['#d9bf8e', '#a98753'], front: ['#bb9d6a', '#7d653e'], right: ['#8c734c', '#463725'] },
  column: { top: ['#ecd0a0', '#b6945d'], front: ['#caab75', '#897043'], right: ['#97794e', '#4e3c27'] },
  core: { top: ['#b9ac94', '#7f715c'], front: ['#938674', '#554c3c'], right: ['#6a6050', '#332d24'] },
  stair: { top: ['#e6cb96', '#b08f58'], front: ['#c5a670', '#836b43'], right: ['#95784d', '#4b3a28'] },
}

const STRUCT_SEQUENCE: { box: Box; range: Range }[] = (() => {
  const sequence: { box: Box; range: Range }[] = []
  sequence.push({ box: STRUCT.raft, range: [0.03, 0.12] })

  const columnRanges = stagger(STRUCT.columns.length, 0.08, 0.28)
  STRUCT.columns.forEach((box, index) => sequence.push({ box, range: columnRanges[index] }))

  const mezzBeamRanges = stagger(STRUCT.mezz.beams.length, 0.24, 0.36)
  STRUCT.mezz.beams.forEach((box, index) => sequence.push({ box, range: mezzBeamRanges[index] }))
  STRUCT.mezz.slabs.forEach((box) => sequence.push({ box, range: [0.3, 0.4] }))

  const l3BeamRanges = stagger(STRUCT.level3.beams.length, 0.2, 0.34)
  STRUCT.level3.beams.forEach((box, index) => sequence.push({ box, range: l3BeamRanges[index] }))
  STRUCT.level3.slabs.forEach((box, index) => sequence.push({ box, range: index === 0 ? [0.3, 0.4] : [0.34, 0.44] }))

  STRUCT.stair.forEach((box) => {
    if (box.id.startsWith('stair-a-')) {
      const i = Number(box.id.split('-').pop())
      const start = 0.4 + i * 0.008
      sequence.push({ box, range: [start, start + 0.06] })
    } else if (box.id === 'stair-landing') {
      sequence.push({ box, range: [0.46, 0.54] })
    } else {
      const i = Number(box.id.split('-').pop())
      const start = 0.47 + i * 0.007
      sequence.push({ box, range: [start, start + 0.06] })
    }
  })

  const l4BeamRanges = stagger(STRUCT.level4.beams.length, 0.48, 0.6)
  STRUCT.level4.beams.forEach((box, index) => sequence.push({ box, range: l4BeamRanges[index] }))
  STRUCT.level4.slabs.forEach((box) => sequence.push({ box, range: [0.56, 0.66] }))

  const roofBeamRanges = stagger(STRUCT.roof.beams.length, 0.6, 0.74)
  STRUCT.roof.beams.forEach((box, index) => sequence.push({ box, range: roofBeamRanges[index] }))
  STRUCT.roof.slabs.forEach((box) => sequence.push({ box, range: [0.68, 0.78] }))

  sequence.push({ box: STRUCT.core, range: [0.16, 0.4] })
  sequence.push({ box: STRUCT.coreCap, range: [0.38, 0.48] })
  return sequence
})()

const STRUCT_NOTES: { at: Pt; text: string; anchor?: 'start' | 'middle' | 'end'; leader?: string }[] = (() => {
  const slab = P(-2.8, 14.0, 8.3)
  const core = P(B.x.coreR, B.y.coreB + 4.6, 9.2)
  return [
    { at: [66, 252], text: 'FLAT SLAB +8.10', leader: `M244 246L${slab[0]} ${slab[1]}` },
    { at: [66, 724], text: 'RAFT 600 · C30/37' },
    { at: [1040, 454], text: 'SHEAR CORE', leader: `M1036 450L${core[0]} ${core[1]}` },
    { at: [1160, 762], text: 'COLUMNS 550 × 550 · STAIR · 2 FLIGHTS', anchor: 'end' },
  ]
})()

function StructureSceneImpl({ progress, zoom }: SceneProps) {
  const ref = useSceneProgress(progress, zoom)

  return (
    <svg
      ref={ref}
      viewBox="0 0 1200 800"
      preserveAspectRatio="xMidYMid meet"
      className="h-full w-full overflow-visible"
      style={rootStyle}
      direction="ltr"
      aria-hidden="true"
    >
      <defs>
        <AxoDefs prefix="st" palette={STRUCT_PALETTE} />
        <radialGradient id="st-halo" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#d7bd8b" stopOpacity="0.14" />
          <stop offset="0.6" stopColor="#80633d" stopOpacity="0.05" />
          <stop offset="1" stopColor="#80633d" stopOpacity="0" />
        </radialGradient>
        <pattern id="st-grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M40 0H0V40" fill="none" stroke="#c6a66b" strokeOpacity="0.07" strokeWidth="1" />
        </pattern>
      </defs>

      <rect x="0" y="0" width="1200" height="800" fill="url(#st-grid)" className="ci-fade-in" style={span(0, 0.06)} />
      <ellipse cx="600" cy="430" rx="460" ry="280" fill="url(#st-halo)" />

      {/* Site grid */}
      <g className="ci-fade-in" style={span(0.0, 0.1)} fill="none" stroke="#c6a66b" strokeOpacity="0.14" strokeWidth="0.8">
        {SITE_GRID.map((line, index) => (
          <path key={index} d={seg(line.a, line.b)} vectorEffect="non-scaling-stroke" />
        ))}
      </g>

      {/* Structural axes */}
      <g>
        {STRUCT_GRID_AXES.map((axis, index) => (
          <g key={axis.label}>
            <path
              d={seg(axis.a, axis.b)}
              fill="none"
              stroke="#c6a66b"
              strokeOpacity="0.36"
              strokeWidth="1"
              pathLength={1}
              vectorEffect="non-scaling-stroke"
              className="ci-draw"
              style={span(0.01 + index * 0.008, 0.12 + index * 0.008)}
            />
            <g className="ci-fade-in" style={span(0.08 + index * 0.01, 0.2 + index * 0.01)}>
              <circle cx={axis.at[0]} cy={axis.at[1]} r="15" fill="#0a0908" stroke="#c6a66b" strokeWidth="1.1" vectorEffect="non-scaling-stroke" />
              <text x={axis.at[0]} y={axis.at[1] + 5} textAnchor="middle" className="fill-gold-light font-serif" style={{ fontSize: 15 }}>
                {axis.label}
              </text>
            </g>
          </g>
        ))}
      </g>

      {STRUCT_SEQUENCE.map(({ box, range }) => (
        <g key={box.id} className="ci-grow" style={span(range[0], range[1])}>
          <BoxFaces box={box} prefix="st" stroke="rgba(240,220,180,0.5)" strokeWidth={0.9} />
        </g>
      ))}

      {/* Core floor plates drawn as hairline joints */}
      <g className="ci-fade-in" style={span(0.4, 0.56)} fill="none" stroke="rgba(28,23,16,0.5)" strokeWidth="1" vectorEffect="non-scaling-stroke">
        {[4.35, 8.1, 11.55, 15.0, 18.9].map((zc) => (
          <path
            key={zc}
            d={`${seg(P(B.x.glassR, B.y.coreF, zc), P(B.x.coreR, B.y.coreF, zc))}${seg(P(B.x.coreR, B.y.coreB, zc), P(B.x.coreR, B.y.coreF, zc))}`}
          />
        ))}
      </g>

      {/* Engineering notes, held in the clear margins */}
      {STRUCT_NOTES.map((note, index) => (
        <g key={note.text} className="ci-fade-in" style={span(0.72 + index * 0.035, 0.86 + index * 0.035)}>
          {note.leader ? (
            <path d={note.leader} fill="none" stroke="#d7bd8b" strokeOpacity="0.55" strokeWidth="0.9" vectorEffect="non-scaling-stroke" />
          ) : null}
          <rect
            x={note.at[0] - (note.anchor === 'end' ? 12 : 0)}
            y={note.at[1] - 10}
            width="6"
            height="6"
            fill="#d7bd8b"
            opacity="0.85"
            transform={note.anchor === 'end' ? `rotate(45 ${note.at[0] - 9} ${note.at[1] - 7})` : undefined}
          />
          <text
            x={note.at[0] + (note.anchor === 'end' ? -20 : 14)}
            y={note.at[1]}
            textAnchor={note.anchor ?? 'start'}
            className="fill-ivory/80 font-serif"
            style={{ fontSize: 14.5, letterSpacing: '0.12em' }}
          >
            {note.text}
          </text>
        </g>
      ))}
    </svg>
  )
}

export const StructureScene = memo(StructureSceneImpl)

/* ------------------------------------------------------------------ *
 * Frame 05 — the finished architectural facade
 * ------------------------------------------------------------------ */

const FAC_PALETTE: Palette = {
  stone: { top: ['#ecdbb9', '#c2a77b'], front: ['#dcc7a0', '#a1885d'], right: ['#937d5a', '#57452f'] },
  paving: { top: ['#6f6351', '#3d362b'], front: ['#514838', '#2a251d'], right: ['#3a3328', '#1c1914'] },
  concrete: { top: ['#ab9f8b', '#726756'], front: ['#8a7e6c', '#4f4639'], right: ['#5e5548', '#2e2921'] },
  roof: { top: ['#b3a792', '#786c5a'], front: ['#8d816f', '#514838'], right: ['#605749', '#302b22'] },
  balcony: { top: ['#b8ac97', '#7d715f'], front: ['#918573', '#554c3d'], right: ['#645b4c', '#332d24'] },
  core: { top: ['#b8ab95', '#7a6e5b'], front: ['#918675', '#564d3e'], right: ['#615848', '#322c23'] },
  glass: { top: ['#98a0a0', '#323a3e'], front: ['#3f4c52', '#0f1519'], right: ['#283136', '#0b0f12'] },
  column: { top: ['#cdb68e', '#907853'], front: ['#a8916a', '#635136'], right: ['#7b6849', '#3e3223'] },
  water: { top: ['#232e33', '#070b0d'], front: ['#121a1e', '#05080a'], right: ['#0c1215', '#030506'] },
}

function Tree({ x, y, height, spread, range }: { x: number; y: number; height: number; spread: number; range: Range }) {
  const base = P(x, y, 0)
  const top = P(x, y, height)
  const crowns = [
    { cx: top[0] - spread * 0.34, cy: top[1] + spread * 0.42, rx: spread, ry: spread * 0.5, fill: '#514f33', o: 0.9 },
    { cx: top[0] + spread * 0.36, cy: top[1] + spread * 0.56, rx: spread * 0.9, ry: spread * 0.48, fill: '#6b6541', o: 0.85 },
    { cx: top[0] + 2, cy: top[1] + spread * 0.06, rx: spread * 0.82, ry: spread * 0.42, fill: '#7b7549', o: 0.8 },
    { cx: top[0] + spread * 0.06, cy: top[1] + spread * 1.08, rx: spread * 0.76, ry: spread * 0.38, fill: '#5e5a39', o: 0.85 },
  ]
  return (
    <g className="ci-rise" style={span(range[0], range[1])}>
      <path
        d={`M${base[0]} ${base[1]}Q${base[0] + (top[0] - base[0]) * 0.4 + 6} ${base[1] + (top[1] - base[1]) * 0.5} ${top[0] + 2} ${top[1] + spread * 0.7}`}
        fill="none"
        stroke="#5a4731"
        strokeWidth="3.4"
        strokeLinecap="round"
      />
      <path
        d={`M${base[0] + 2} ${base[1] + (top[1] - base[1]) * 0.48}q${-spread * 0.5} ${-spread * 0.16} ${-spread * 0.94} ${-spread * 0.5}`}
        fill="none"
        stroke="#5a4731"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d={`M${base[0] + 4} ${base[1] + (top[1] - base[1]) * 0.56}q${spread * 0.46} ${-spread * 0.12} ${spread * 0.9} ${-spread * 0.4}`}
        fill="none"
        stroke="#5a4731"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      {crowns.map((crown, index) => (
        <ellipse key={index} cx={crown.cx} cy={crown.cy} rx={crown.rx} ry={crown.ry} fill={crown.fill} fillOpacity={crown.o} />
      ))}
    </g>
  )
}

function Grass({ x, y, count, spread, range }: { x: number; y: number; count: number; spread: number; range: Range }) {
  const base = P(x, y, 0.16)
  const blades = Array.from({ length: count }, (_, i) => {
    const offset = (i - (count - 1) / 2) * (spread / count)
    const tipX = base[0] + offset * 2.2 + Math.sin(i * 2.1) * 5
    const tipY = base[1] - 12 - ((i * 7) % 11)
    return `M${base[0] + offset} ${base[1]}Q${base[0] + offset + (tipX - base[0]) * 0.35} ${base[1] - 8} ${tipX.toFixed(1)} ${tipY}`
  }).join('')
  return <path d={blades} className="ci-fade-in" style={span(range[0], range[1])} fill="none" stroke="#8d8656" strokeOpacity="0.8" strokeWidth="1.3" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
}

function FacadeSceneImpl({ progress, zoom }: SceneProps) {
  const ref = useSceneProgress(progress, zoom)
  const sweepWidth = useTransform(progress, [0.0, 0.62], [0, 1440])

  const mainBlock = findBox('main-block')
  const roofCap = findBox('roof-cap')
  const core = findBox('core')
  const coreCap = findBox('core-cap')
  const balcony = findBox('balcony')
  const balconyGlass = findBox('balcony-glass')
  const leftWing = findBox('left-wing')

  /* ----- shared, deterministic detail geometry ----- */
  const podium = PODIUM[0]
  const steps = [PODIUM[1], PODIUM[2], PODIUM[3]]

  const podiumJoints = Array.from({ length: 13 }, (_, i) => {
    const gx = i * 2.2
    return seg(P(gx, B.y.blockF, 0), P(gx, B.y.blockF, B.z.podium))
  }).join('')

  const terracePaving = Array.from({ length: 11 }, (_, i) => {
    const gx = B.x.wingR + ((B.x.glassR - B.x.wingR) * i) / 10
    return seg(P(gx, B.y.glassF, B.z.podium + 0.011), P(gx, B.y.blockF, B.z.podium + 0.011))
  }).join('')

  const wingJoints = [
    ...Array.from({ length: 5 }, (_, i) => {
      const gx = (B.x.wingR * (i + 1)) / 6
      return seg(P(gx, B.y.wingF, B.z.podium), P(gx, B.y.wingF, B.z.l3))
    }),
    seg(P(0, B.y.wingF, 4.35), P(B.x.wingR, B.y.wingF, 4.35)),
    seg(P(0, B.y.wingF, 6.2), P(B.x.wingR, B.y.wingF, 6.2)),
  ].join('')

  const glassMullions = Array.from({ length: 11 }, (_, i) => {
    const gx = B.x.wingR + ((B.x.glassR - B.x.wingR) * i) / 10
    return seg(P(gx, B.y.glassF, B.z.podium), P(gx, B.y.glassF, B.z.l3))
  }).join('')
  const glassTransoms = [B.z.mezz, 6.25].map((zt) => seg(P(B.x.wingR, B.y.glassF, zt), P(B.x.glassR, B.y.glassF, zt))).join('')

  const stairSilhouette = [
    P(6.92, 3.2, B.z.podium),
    P(10.16, 3.2, B.z.mezz),
    P(10.9, 3.2, B.z.mezz),
    P(6.92, 3.2, B.z.l3),
  ]
    .map((point, index) => `${index === 0 ? 'M' : 'L'}${point[0]} ${point[1]}`)
    .join('')

  const mainJoints = [
    ...Array.from({ length: 11 }, (_, i) => {
      const gx = B.x.blockL + ((B.x.glassR - B.x.blockL) * (i + 1)) / 12
      return seg(P(gx, B.y.blockF, B.z.l3 + 0.3), P(gx, B.y.blockF, B.z.roof - 0.2))
    }),
    seg(P(B.x.blockL, B.y.blockF, B.z.l4), P(B.x.glassR, B.y.blockF, B.z.l4)),
  ].join('')

  const ribbonQuads = [OPENINGS.ribbonLow, OPENINGS.ribbonHigh].map((open, index) => {
    const bays = 12
    const mullions = Array.from({ length: bays - 1 }, (_, i) => {
      const gx = open.x[0] + ((open.x[1] - open.x[0]) * (i + 1)) / bays
      return seg(P(gx, B.y.blockF, open.z[0]), P(gx, B.y.blockF, open.z[1]))
    }).join('')
    return {
      key: index,
      frame: frontQuad(B.y.blockF, open.x[0] - 0.08, open.x[1] + 0.08, open.z[0] - 0.08, open.z[1] + 0.08),
      glass: frontQuad(B.y.blockF, open.x[0], open.x[1], open.z[0], open.z[1]),
      mullions,
      head: seg(P(open.x[0], B.y.blockF, open.z[1]), P(open.x[1], B.y.blockF, open.z[1])),
    }
  })

  const coreFormwork = [
    ...Array.from({ length: 21 }, (_, i) => {
      const gz = 1.5 + i * 0.84
      return seg(P(B.x.glassR, B.y.coreF, gz), P(B.x.coreR, B.y.coreF, gz))
    }),
    seg(P(22.2, B.y.coreF, B.z.podium), P(22.2, B.y.coreF, B.z.coreTop)),
    seg(P(24.4, B.y.coreF, B.z.podium), P(24.4, B.y.coreF, B.z.coreTop)),
  ].join('')

  const coreSideFormwork = [
    ...Array.from({ length: 21 }, (_, i) => {
      const gz = 1.5 + i * 0.84
      return seg(P(B.x.coreR, B.y.coreB, gz), P(B.x.coreR, B.y.coreF, gz))
    }),
    seg(P(B.x.coreR, 4.6, B.z.podium), P(B.x.coreR, 4.6, B.z.coreTop)),
    seg(P(B.x.coreR, 9.0, B.z.podium), P(B.x.coreR, 9.0, B.z.coreTop)),
  ].join('')

  const coreTies: { cx: number; cy: number }[] = []
  for (let j = 0; j < 20; j += 1) {
    for (let i = 0; i < 6; i += 1) {
      const cx = B.x.glassR + 0.6 + i * 1.02 + (j % 2) * 0.5
      const cz = 1.6 + j * 0.86
      if (cx > B.x.coreR - 0.35) continue
      const [sx, sy] = P(cx, B.y.coreF, cz)
      coreTies.push({ cx: sx, cy: sy })
    }
  }
  for (let j = 0; j < 20; j += 1) {
    for (let i = 0; i < 10; i += 1) {
      const cyw = B.y.coreB + 0.7 + i * 1.1 + (j % 2) * 0.5
      const cz = 1.6 + j * 0.86
      if (cyw > B.y.coreF - 0.4) continue
      const [sx, sy] = P(B.x.coreR, cyw, cz)
      coreTies.push({ cx: sx, cy: sy })
    }
  }

  const roofTop = roofCap
  const roofMembrane = Array.from({ length: 6 }, (_, i) => {
    const gy = 1.6 + i * 2.1
    return seg(P(B.x.roofL + 0.8, gy, roofTop.z[1] + 0.01), P(B.x.roofR - 0.8, gy, roofTop.z[1] + 0.01))
  }).join('')

  const poolTop = POOL_WATER.z[1] + 0.002
  const poolStreaks = [7.0, 9.6, 12.4, 15.2, 18.4, 21.6, 24.6].map((px, index) => {
    const start = P(px, 17.2, poolTop)
    const end = P(px + 0.5 + (index % 2) * 0.4, 20.4 - (index % 3) * 0.5, poolTop)
    return seg(start, end)
  })

  const ledFront = seg(P(B.x.blockL, B.y.blockF, B.z.l3 + 0.02), P(B.x.glassR, B.y.blockF, B.z.l3 + 0.02))
  const balustradeRail = seg(P(B.x.blockL, 15.6, 9.5), P(1.4, 15.6, 9.5))
  const balustradePosts = [-2.6, -1.25, 0.05, 1.4].map((px) => seg(P(px, 15.6, 8.38), P(px, 15.6, 9.5))).join('')
  const frontColumns = COLUMN_BOXES.filter((box) => box.y[1] >= 12.5 && box.x[0] > 7)

  return (
    <svg
      ref={ref}
      viewBox="0 0 1200 800"
      preserveAspectRatio="xMidYMid meet"
      className="h-full w-full overflow-visible"
      style={rootStyle}
      direction="ltr"
      aria-hidden="true"
    >
      <defs>
        <AxoDefs prefix="fac" palette={FAC_PALETTE} />

        <linearGradient id="fac-win" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0f1519" />
          <stop offset="0.5" stopColor="#2a231a" />
          <stop offset="0.8" stopColor="#8a6537" />
          <stop offset="1" stopColor="#e4bb77" />
        </linearGradient>
        <linearGradient id="fac-lobby" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0c1013" />
          <stop offset="0.38" stopColor="#241d16" />
          <stop offset="0.72" stopColor="#7c5a2e" />
          <stop offset="1" stopColor="#e9ba70" />
        </linearGradient>
        <linearGradient id="fac-slot" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2a2117" />
          <stop offset="0.35" stopColor="#7c5c30" />
          <stop offset="0.75" stopColor="#e2b673" />
          <stop offset="1" stopColor="#ffe4ae" />
        </linearGradient>
        <linearGradient id="fac-glass-sheen" x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0" stopColor="#cdd8dc" stopOpacity="0.34" />
          <stop offset="0.45" stopColor="#5c6b73" stopOpacity="0.14" />
          <stop offset="1" stopColor="#141a1d" stopOpacity="0.3" />
        </linearGradient>
        <linearGradient id="fac-sweep-g" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" />
          <stop offset="0.82" stopColor="#fff" />
          <stop offset="1" stopColor="#000" />
        </linearGradient>
        <radialGradient id="fac-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#ffe2a8" stopOpacity="0.75" />
          <stop offset="0.45" stopColor="#e2b26a" stopOpacity="0.32" />
          <stop offset="1" stopColor="#c6a66b" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="fac-halo" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#d7a860" stopOpacity="0.2" />
          <stop offset="0.55" stopColor="#80633d" stopOpacity="0.08" />
          <stop offset="1" stopColor="#80633d" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="fac-pool-sheen" x1="0" y1="1" x2="0.4" y2="0">
          <stop offset="0" stopColor="#3a4a52" stopOpacity="0.55" />
          <stop offset="0.5" stopColor="#1a2227" stopOpacity="0.2" />
          <stop offset="1" stopColor="#0c1114" stopOpacity="0" />
        </linearGradient>
        <filter id="fac-blur" x="-40%" y="-400%" width="180%" height="900%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
        <filter id="fac-blur-sm" x="-60%" y="-300%" width="220%" height="700%">
          <feGaussianBlur stdDeviation="2.6" />
        </filter>
        <clipPath id="fac-pool-clip">
          <path d={topQuad(poolTop, POOL_WATER.x[0], POOL_WATER.x[1], POOL_WATER.y[0], POOL_WATER.y[1])} />
        </clipPath>
        <clipPath id="fac-glass-clip">
          <path d={frontQuad(B.y.glassF, B.x.wingR, B.x.glassR, B.z.podium, B.z.l3)} />
        </clipPath>
        <mask id="fac-sweep" maskUnits="userSpaceOnUse" x="0" y="0" width="1200" height="800">
          <motion.rect x="0" y="0" height="800" fill="url(#fac-sweep-g)" style={{ width: sweepWidth }} />
        </mask>
      </defs>

      <ellipse cx="600" cy="430" rx="500" ry="300" fill="url(#fac-halo)" className="ci-fade-in" style={span(0, 0.2)} />

      {/* Site ground */}
      <g className="ci-fade-in" style={span(0.0, 0.14)}>
        <path d={topQuad(0, -10, 33, -3, 24)} fill="#0d0c0a" />
        <g fill="none" stroke="#c6a66b" strokeOpacity="0.13" strokeWidth="0.8" vectorEffect="non-scaling-stroke">
          {SITE_GRID.map((line, index) => (
            <path key={index} d={seg(line.a, line.b)} />
          ))}
        </g>
      </g>

      {/* Architecture revealed by a soft cladding sweep */}
      <g mask="url(#fac-sweep)">
        {/* Podium and steps */}
        <BoxFaces box={podium} prefix="fac" />
        <path d={podiumJoints} fill="none" stroke="rgba(30,24,16,0.45)" strokeWidth="0.9" vectorEffect="non-scaling-stroke" />
        <path d={terracePaving} fill="none" stroke="rgba(30,24,16,0.4)" strokeWidth="0.8" vectorEffect="non-scaling-stroke" />
        {steps.map((step) => (
          <BoxFaces key={step.id} box={step} prefix="fac" />
        ))}

        {/* Left wing */}
        <BoxFaces box={leftWing} prefix="fac" />
        <path d={wingJoints} fill="none" stroke="rgba(38,28,17,0.4)" strokeWidth="0.8" vectorEffect="non-scaling-stroke" />
        {OPENINGS.wingWindows.map((win, index) => (
          <g key={index}>
            <path d={frontQuad(B.y.wingF, win.x[0] - 0.08, win.x[1] + 0.08, win.z[0] - 0.08, win.z[1] + 0.08)} fill="#2a2117" stroke="#d7bd8b" strokeOpacity="0.5" strokeWidth="1" vectorEffect="non-scaling-stroke" />
            <path d={frontQuad(B.y.wingF, win.x[0], win.x[1], win.z[0], win.z[1])} fill="url(#fac-win)" />
            <path d={seg(P((win.x[0] + win.x[1]) / 2, B.y.wingF, win.z[0]), P((win.x[0] + win.x[1]) / 2, B.y.wingF, win.z[1]))} fill="none" stroke="#c6a66b" strokeWidth="1.2" strokeOpacity="0.7" vectorEffect="non-scaling-stroke" />
          </g>
        ))}

        {/* Recessed double-height glazed lobby */}
        <g>
          <path d={frontQuad(B.y.glassB + 0.01, B.x.wingR, B.x.glassR, B.z.podium, B.z.l3)} fill="url(#fac-lobby)" />
          <path d={frontQuad(B.y.glassB + 0.02, 10.9, B.x.glassR, B.z.mezz - 0.15, B.z.mezz + 0.15)} fill="#2c2116" />
          <path d={seg(P(10.9, B.y.glassB + 0.02, B.z.mezz + 0.15), P(B.x.glassR, B.y.glassB + 0.02, B.z.mezz + 0.15))} fill="none" stroke="#f0dcb4" strokeOpacity="0.35" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          <path d={stairSilhouette} fill="none" stroke="#f0ebdd" strokeOpacity="0.32" strokeWidth="1.1" vectorEffect="non-scaling-stroke" />
          {[12.7, 17.5].map((cx) => (
            <path key={cx} d={frontQuad(B.y.glassB + 0.03, cx - 0.18, cx + 0.18, B.z.podium, B.z.l3)} fill="#d9c29a" fillOpacity="0.26" />
          ))}
          {[12.2, 14.0, 15.5].map((cx) => (
            <circle key={cx} cx={P(cx, B.y.glassB + 0.04, 6.7)[0]} cy={P(cx, B.y.glassB + 0.04, 6.7)[1]} r="2.6" fill="#ffe4b0" fillOpacity="0.85" filter="url(#fac-blur-sm)" />
          ))}
          <path d={seg(P(B.x.wingR + 0.9, B.y.glassB + 0.04, 7.92), P(B.x.glassR - 0.6, B.y.glassB + 0.04, 7.92))} fill="none" stroke="#ffe4b0" strokeWidth="1.6" strokeOpacity="0.7" vectorEffect="non-scaling-stroke" />

          <path d={frontQuad(B.y.glassF, B.x.wingR, B.x.glassR, B.z.podium, B.z.l3)} fill="url(#fac-glass-sheen)" />
          <g clipPath="url(#fac-glass-clip)">
            <path
              d={`M${P(8.6, B.y.glassF, B.z.l3)[0]} ${P(8.6, B.y.glassF, B.z.l3)[1]}L${P(11.6, B.y.glassF, B.z.l3)[0]} ${P(11.6, B.y.glassF, B.z.l3)[1]}L${P(9.2, B.y.glassF, B.z.podium)[0]} ${P(9.2, B.y.glassF, B.z.podium)[1]}L${P(6.2, B.y.glassF, B.z.podium)[0]} ${P(6.2, B.y.glassF, B.z.podium)[1]}Z`}
              fill="#cdd8dc"
              fillOpacity="0.06"
            />
          </g>
          <path d={glassMullions} fill="none" stroke="#b08d58" strokeWidth="1.5" strokeOpacity="0.9" vectorEffect="non-scaling-stroke" />
          <path d={glassTransoms} fill="none" stroke="#b08d58" strokeWidth="1.3" strokeOpacity="0.85" vectorEffect="non-scaling-stroke" />
          <path
            d={frontQuad(B.y.glassF, OPENINGS.lobbyDoor.x[0], OPENINGS.lobbyDoor.x[1], OPENINGS.lobbyDoor.z[0], OPENINGS.lobbyDoor.z[1])}
            fill="#f5cd88"
            fillOpacity="0.16"
            stroke="#e2c089"
            strokeWidth="1.8"
            strokeOpacity="0.9"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d={seg(P((OPENINGS.lobbyDoor.x[0] + OPENINGS.lobbyDoor.x[1]) / 2, B.y.glassF, OPENINGS.lobbyDoor.z[0]), P((OPENINGS.lobbyDoor.x[0] + OPENINGS.lobbyDoor.x[1]) / 2, B.y.glassF, OPENINGS.lobbyDoor.z[1]))}
            fill="none"
            stroke="#e2c089"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
          />
        </g>

        {/* Front colonnade under the cantilever */}
        {frontColumns.map((box) => (
          <BoxFaces key={box.id} box={box} prefix="fac" stroke="rgba(240,220,180,0.42)" />
        ))}

        {/* Stone-clad upper volume */}
        <BoxFaces box={mainBlock} prefix="fac" />
        <path d={mainJoints} fill="none" stroke="rgba(38,28,17,0.42)" strokeWidth="0.9" vectorEffect="non-scaling-stroke" />
        <path
          d={seg(P(B.x.blockL, B.y.blockF, B.z.roof - 0.04), P(B.x.glassR, B.y.blockF, B.z.roof - 0.04))}
          fill="none"
          stroke="#fff0d2"
          strokeOpacity="0.35"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
        {ribbonQuads.map((ribbon) => (
          <g key={ribbon.key}>
            <path d={ribbon.frame} fill="#2a2118" stroke="#d7bd8b" strokeOpacity="0.55" strokeWidth="1" vectorEffect="non-scaling-stroke" />
            <path d={ribbon.glass} fill="url(#fac-win)" />
            <path d={ribbon.mullions} fill="none" stroke="#1f1912" strokeWidth="2.2" vectorEffect="non-scaling-stroke" />
            <path d={ribbon.mullions} fill="none" stroke="#d7bd8b" strokeOpacity="0.55" strokeWidth="0.9" vectorEffect="non-scaling-stroke" transform="translate(1.5 0)" />
            <path d={ribbon.head} fill="none" stroke="#ffe5b2" strokeOpacity="0.5" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          </g>
        ))}
        <g>
          <path
            d={frontQuad(B.y.blockF, OPENINGS.balconyDoor.x[0] - 0.08, OPENINGS.balconyDoor.x[1] + 0.08, OPENINGS.balconyDoor.z[0] - 0.08, OPENINGS.balconyDoor.z[1] + 0.08)}
            fill="#2a2118"
            stroke="#d7bd8b"
            strokeOpacity="0.55"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d={frontQuad(B.y.blockF, OPENINGS.balconyDoor.x[0], OPENINGS.balconyDoor.x[1], OPENINGS.balconyDoor.z[0], OPENINGS.balconyDoor.z[1])}
            fill="url(#fac-win)"
          />
          <path
            d={seg(P((OPENINGS.balconyDoor.x[0] + OPENINGS.balconyDoor.x[1]) / 2, B.y.blockF, OPENINGS.balconyDoor.z[0]), P((OPENINGS.balconyDoor.x[0] + OPENINGS.balconyDoor.x[1]) / 2, B.y.blockF, OPENINGS.balconyDoor.z[1]))}
            fill="none"
            stroke="#c6a66b"
            strokeWidth="1.3"
            strokeOpacity="0.75"
            vectorEffect="non-scaling-stroke"
          />
        </g>
        <path d={ledFront} fill="none" stroke="#ffe8b6" strokeWidth="2.2" strokeLinecap="round" vectorEffect="non-scaling-stroke" />

        {/* Roof */}
        <BoxFaces box={roofCap} prefix="fac" />
        <path d={roofMembrane} fill="none" stroke="rgba(30,24,16,0.32)" strokeWidth="0.8" vectorEffect="non-scaling-stroke" />

        {/* Cantilevered corner balcony */}
        <BoxFaces box={balcony} prefix="fac" />
        <BoxFaces box={balconyGlass} prefix="fac" opacity={0.5} stroke="rgba(240,225,190,0.6)" />
        <path d={balustradeRail} fill="none" stroke="#f0dcb4" strokeWidth="1.6" strokeOpacity="0.85" vectorEffect="non-scaling-stroke" />
        <path d={balustradePosts} fill="none" stroke="#d7bd8b" strokeWidth="1.1" strokeOpacity="0.65" vectorEffect="non-scaling-stroke" />

        {/* Board-formed concrete core */}
        <BoxFaces box={core} prefix="fac" />
        <path d={coreFormwork} fill="none" stroke="rgba(28,23,16,0.42)" strokeWidth="0.8" vectorEffect="non-scaling-stroke" />
        <path d={coreSideFormwork} fill="none" stroke="rgba(24,20,14,0.45)" strokeWidth="0.8" vectorEffect="non-scaling-stroke" />
        <g fill="rgba(22,18,13,0.5)">
          {coreTies.map((tie, index) => (
            <circle key={index} cx={tie.cx} cy={tie.cy} r="1.35" />
          ))}
        </g>
        <g>
          <path
            d={frontQuad(B.y.coreF, OPENINGS.coreSlotV.x[0] - 0.1, OPENINGS.coreSlotV.x[1] + 0.1, OPENINGS.coreSlotV.z[0] - 0.1, OPENINGS.coreSlotV.z[1] + 0.1)}
            fill="#2a2118"
            stroke="#d7bd8b"
            strokeOpacity="0.55"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
          <path d={frontQuad(B.y.coreF, OPENINGS.coreSlotV.x[0], OPENINGS.coreSlotV.x[1], OPENINGS.coreSlotV.z[0], OPENINGS.coreSlotV.z[1])} fill="url(#fac-slot)" />
          <path
            d={frontQuad(B.y.coreF, OPENINGS.coreSlotH.x[0] - 0.1, OPENINGS.coreSlotH.x[1] + 0.1, OPENINGS.coreSlotH.z[0] - 0.1, OPENINGS.coreSlotH.z[1] + 0.1)}
            fill="#2a2118"
            stroke="#d7bd8b"
            strokeOpacity="0.55"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
          <path d={frontQuad(B.y.coreF, OPENINGS.coreSlotH.x[0], OPENINGS.coreSlotH.x[1], OPENINGS.coreSlotH.z[0], OPENINGS.coreSlotH.z[1])} fill="url(#fac-win)" />
          <path
            d={seg(P(OPENINGS.coreSlotH.x[0] + 1.5, B.y.coreF, OPENINGS.coreSlotH.z[0]), P(OPENINGS.coreSlotH.x[0] + 1.5, B.y.coreF, OPENINGS.coreSlotH.z[1]))}
            fill="none"
            stroke="#c6a66b"
            strokeWidth="1.2"
            strokeOpacity="0.7"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d={seg(P(OPENINGS.coreSlotH.x[0] + 2.9, B.y.coreF, OPENINGS.coreSlotH.z[0]), P(OPENINGS.coreSlotH.x[0] + 2.9, B.y.coreF, OPENINGS.coreSlotH.z[1]))}
            fill="none"
            stroke="#c6a66b"
            strokeWidth="1.2"
            strokeOpacity="0.7"
            vectorEffect="non-scaling-stroke"
          />
        </g>
        <BoxFaces box={coreCap} prefix="fac" />
      </g>

      {/* Warm architectural lighting */}
      <g className="ci-fade-in" style={span(0.42, 0.78)}>
        <path d={ledFront} fill="none" stroke="#ffe2a8" strokeWidth="10" strokeOpacity="0.55" strokeLinecap="round" filter="url(#fac-blur)" />
        <ellipse cx={P(24, B.y.coreF, 1.4)[0]} cy={P(24, B.y.coreF, 1.4)[1] + 20} rx="120" ry="58" fill="url(#fac-glow)" opacity="0.6" />
        <ellipse cx={P(11, B.y.glassF, 0.9)[0]} cy={P(11, B.y.glassF, 0.9)[1] + 26} rx="190" ry="64" fill="url(#fac-glow)" opacity="0.42" />
        <ellipse cx={P(-0.8, 15.2, 8.1)[0]} cy={P(-0.8, 15.2, 8.1)[1] + 12} rx="86" ry="40" fill="url(#fac-glow)" opacity="0.4" />
        <path
          d={frontQuad(B.y.coreF, OPENINGS.coreSlotV.x[0], OPENINGS.coreSlotV.x[1], OPENINGS.coreSlotV.z[0], OPENINGS.coreSlotV.z[1])}
          fill="#ffdf9f"
          fillOpacity="0.5"
          filter="url(#fac-blur)"
        />
      </g>

      {/* Planting */}
      <Tree x={-6.4} y={15.6} height={6.2} spread={46} range={[0.44, 0.66]} />
      <Tree x={29.0} y={14.2} height={5.6} spread={40} range={[0.52, 0.74]} />
      <Grass x={-4.4} y={15.9} count={7} spread={34} range={[0.5, 0.66]} />
      <Grass x={2.6} y={15.9} count={6} spread={26} range={[0.54, 0.7]} />
      <Grass x={7.4} y={16.0} count={5} spread={22} range={[0.58, 0.72]} />
      <Grass x={13.2} y={16.0} count={6} spread={24} range={[0.6, 0.74]} />
      <Grass x={24.6} y={16.0} count={6} spread={26} range={[0.62, 0.78]} />

      {/* Reflecting pool */}
      <g className="ci-fade-in" style={span(0.36, 0.58)}>
        <BoxFaces box={POOL_COPING} prefix="fac" stroke="rgba(240,235,221,0.22)" />
      </g>
      <g className="ci-fade-in" style={span(0.42, 0.66)}>
        <BoxFaces box={POOL_WATER} prefix="fac" stroke="rgba(198,166,107,0.34)" />
        <g clipPath="url(#fac-pool-clip)">
          <path d={topQuad(poolTop, POOL_WATER.x[0], POOL_WATER.x[1], POOL_WATER.y[0], POOL_WATER.y[1])} fill="url(#fac-pool-sheen)" />
          <ellipse cx={P(13, 17.4, poolTop)[0]} cy={P(13, 17.4, poolTop)[1]} rx="260" ry="44" fill="url(#fac-glow)" opacity="0.34" />
          {poolStreaks.map((d, index) => (
            <path key={index} d={d} fill="none" stroke="#ecc687" strokeOpacity={0.34 - index * 0.025} strokeWidth={3.2 - (index % 3) * 0.5} strokeLinecap="round" />
          ))}
          {Array.from({ length: 7 }, (_, index) => {
            const gy = 17.6 + index * 0.48
            return (
              <path
                key={gy}
                d={seg(P(3.4 + (index % 3) * 2.6, gy, poolTop), P(12.6 + (index % 4) * 2.8, gy, poolTop))}
                fill="none"
                stroke="#f0e2c4"
                strokeOpacity="0.16"
                strokeWidth="1.1"
              />
            )
          })}
        </g>
      </g>
    </svg>
  )
}

export const FacadeScene = memo(FacadeSceneImpl)
