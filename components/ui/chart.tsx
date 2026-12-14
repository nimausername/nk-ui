"use client"

import { motion, useReducedMotion } from "motion/react"
import {
  createContext,
  use,
  useCallback,
  useEffect,
  useId,
  useState,
  type ComponentProps,
  type KeyboardEvent,
  type PointerEvent,
} from "react"

import { cn } from "@/lib/utils"

const PADDING = { top: 20, right: 8, bottom: 28, left: 8 } as const
const GRID_ROWS = 4
const DRAW = { duration: 0.9, ease: [0.22, 1, 0.36, 1] } as const
const FADE = { duration: 0.6, ease: [0.22, 1, 0.36, 1] } as const

/**
 * One row of chart data. The `x` and `y` keys are named by the chart props.
 */
type ChartDatum = Record<string, string | number>

/**
 * Props for the chart frame.
 */
type ChartProps = ComponentProps<"div"> & {
  /** Rows, in plot order from start to end. */
  readonly data: readonly ChartDatum[]
  /** Field used as the horizontal label. */
  readonly x: string
  /** Field used as the area value. */
  readonly y: string
  /** Accessible name, and the name shown in the tooltip. */
  readonly label: string
}

type ChartGeometry = {
  readonly width: number
  readonly height: number
  readonly xAt: (index: number) => number
  readonly yAt: (value: number) => number
  readonly baseline: number
}

type ChartContextValue = {
  readonly data: readonly ChartDatum[]
  readonly xKey: string
  readonly yKey: string
  readonly label: string
  readonly geometry: ChartGeometry | null
  readonly activeIndex: number | null
}

const ChartContext = createContext<ChartContextValue | null>(null)

/**
 * Read chart state. Throws when used outside `Chart`.
 */
const useChart = () => {
  const context = use(ChartContext)
  if (!context) {
    throw new Error("useChart must be used within Chart")
  }
  return context
}

const readNumber = (value: string | number | undefined) => {
  const number = typeof value === "number" ? value : Number(value)
  return Number.isFinite(number) ? number : null
}

const formatValue = (value: number) => new Intl.NumberFormat("en").format(value)

/**
 * Smooth line through the points. The ends stay on the first and last point.
 */
const smoothLine = (points: readonly { x: number; y: number }[]) => {
  const first = points[0]
  if (!first) {
    return ""
  }
  if (points.length === 1) {
    return `M ${first.x} ${first.y}`
  }
  let path = `M ${first.x} ${first.y}`
  for (let index = 0; index < points.length - 1; index += 1) {
    const previous = points[index - 1] ?? points[index]
    const current = points[index]
    const next = points[index + 1]
    const after = points[index + 2] ?? next
    if (!previous || !current || !next || !after) {
      continue
    }
    const controlStartX = current.x + (next.x - previous.x) / 6
    const controlStartY = current.y + (next.y - previous.y) / 6
    const controlEndX = next.x - (after.x - current.x) / 6
    const controlEndY = next.y - (after.y - current.y) / 6
    path += ` C ${controlStartX} ${controlStartY}, ${controlEndX} ${controlEndY}, ${next.x} ${next.y}`
  }
  return path
}

/**
 * Close a line down to the baseline so the fill can fade out.
 */
const areaPath = (line: string, points: readonly { x: number; y: number }[], baseline: number) => {
  const first = points[0]
  const last = points[points.length - 1]
  if (!line || !first || !last) {
    return ""
  }
  return `${line} L ${last.x} ${baseline} L ${first.x} ${baseline} Z`
}

/**
 * A quiet area chart. The plot stays left to right, including on a right-to-left page.
 */
const Chart = ({ data, x, y, label, className, children, onKeyDown, ...props }: ChartProps) => {
  const [node, setNode] = useState<HTMLDivElement | null>(null)
  const [size, setSize] = useState({ width: 0, height: 0 })
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  useEffect(() => {
    if (!node) {
      return
    }
    const observer = new ResizeObserver(([entry]) => {
      if (!entry) {
        return
      }
      const { width, height } = entry.contentRect
      setSize((current) =>
        current.width === width && current.height === height ? current : { width, height }
      )
    })
    observer.observe(node)
    return () => observer.disconnect()
  }, [node])

  const innerWidth = Math.max(0, size.width - PADDING.left - PADDING.right)
  const innerHeight = Math.max(0, size.height - PADDING.top - PADDING.bottom)
  const values = data
    .map((row) => readNumber(row[y]))
    .filter((value): value is number => value !== null)
  const min = Math.min(0, ...values)
  const max = Math.max(0, ...values)
  const span = max - min || 1
  const yMin = min === 0 ? 0 : min - span * 0.08
  const yMax = max + span * 0.08
  const ySpan = yMax - yMin || 1

  const xAt = (index: number) => {
    if (data.length <= 1) {
      return PADDING.left + innerWidth / 2
    }
    return PADDING.left + (index / (data.length - 1)) * innerWidth
  }
  const yAt = (value: number) => PADDING.top + (1 - (value - yMin) / ySpan) * innerHeight
  const baseline = yAt(0)
  const geometry = size.width > 0 && size.height > 0 ? { width: size.width, height: size.height, xAt, yAt, baseline } : null

  const handlePointerMove = (event: PointerEvent<SVGSVGElement>) => {
    if (!geometry) {
      return
    }
    const rect = event.currentTarget.getBoundingClientRect()
    const localX = event.clientX - rect.left
    let nearest = 0
    let best = Number.POSITIVE_INFINITY
    for (let index = 0; index < data.length; index += 1) {
      const distance = Math.abs(xAt(index) - localX)
      if (distance < best) {
        best = distance
        nearest = index
      }
    }
    setActiveIndex(nearest)
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(event)
    if (event.defaultPrevented || data.length === 0) {
      return
    }
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") {
      return
    }
    event.preventDefault()
    setActiveIndex((current) => {
      const start = current ?? 0
      const next = event.key === "ArrowRight" ? start + 1 : start - 1
      return Math.min(data.length - 1, Math.max(0, next))
    })
  }

  const clearActive = useCallback(() => setActiveIndex(null), [])

  return (
    <ChartContext
      value={{
        data,
        xKey: x,
        yKey: y,
        label,
        geometry,
        activeIndex,
      }}
    >
      <div
        ref={setNode}
        dir="ltr"
        role="group"
        aria-label={label}
        data-slot="chart"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        className={cn(
          "relative w-full text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
          className
        )}
        {...props}
      >
        <table className="sr-only">
          <caption>{label}</caption>
          <thead>
            <tr>
              <th scope="col">{x}</th>
              <th scope="col">{label}</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row, index) => (
              <tr key={`${String(row[x])}-${index}`}>
                <th scope="row">{String(row[x])}</th>
                <td>{String(row[y])}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {geometry ? (
          <svg
            width={geometry.width}
            height={geometry.height}
            viewBox={`0 0 ${geometry.width} ${geometry.height}`}
            role="presentation"
            className="block"
            onPointerMove={handlePointerMove}
            onPointerLeave={clearActive}
          >
            <ChartGrid />
            {children}
            <ChartLabels />
          </svg>
        ) : null}
        <ChartTooltip />
      </div>
    </ChartContext>
  )
}

/**
 * Horizontal hairlines behind the series.
 */
const ChartGrid = () => {
  const { geometry } = useChart()
  if (!geometry) {
    return null
  }
  const lines = Array.from({ length: GRID_ROWS }, (_, index) => {
    const y = PADDING.top + (index / (GRID_ROWS - 1)) * (geometry.baseline - PADDING.top)
    return y
  })

  return (
    <g data-slot="chart-grid" className="stroke-border">
      {lines.map((y) => (
        <line
          key={y}
          x1={PADDING.left}
          x2={geometry.width - PADDING.right}
          y1={y}
          y2={y}
          strokeWidth={1}
          strokeDasharray="2 4"
        />
      ))}
    </g>
  )
}

/**
 * One filled series. The stroke draws in, then the fill fades to the page.
 */
const ChartArea = () => {
  const { data, yKey, geometry, activeIndex } = useChart()
  const reduced = useReducedMotion()
  const gradientId = useId().replaceAll(":", "")
  if (!geometry) {
    return null
  }

  const points = data.flatMap((row, index) => {
    const value = readNumber(row[yKey])
    if (value === null) {
      return []
    }
    return [{ x: geometry.xAt(index), y: geometry.yAt(value), index }]
  })
  const line = smoothLine(points)
  const area = areaPath(line, points, geometry.baseline)
  const active = points.find((point) => point.index === activeIndex)
  if (!line) {
    return null
  }

  return (
    <g data-slot="chart-area" className="text-foreground">
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="currentColor" stopOpacity="0.16" />
          <stop offset="45%" stopColor="currentColor" stopOpacity="0.05" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
      </defs>
      <motion.path
        d={area}
        fill={`url(#${gradientId})`}
        initial={reduced ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={reduced ? { duration: 0 } : FADE}
      />
      <motion.path
        d={line}
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinejoin="round"
        strokeLinecap="round"
        initial={reduced ? false : { pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={reduced ? { duration: 0 } : DRAW}
      />
      {active ? (
        <g>
          <line
            x1={active.x}
            x2={active.x}
            y1={PADDING.top}
            y2={geometry.baseline}
            className="stroke-border"
            strokeWidth={1}
          />
          <circle cx={active.x} cy={active.y} r={3.5} className="fill-background stroke-foreground" strokeWidth={1.5} />
        </g>
      ) : null}
    </g>
  )
}

/**
 * Labels along the bottom of the plot.
 */
const ChartLabels = () => {
  const { data, xKey, geometry } = useChart()
  if (!geometry) {
    return null
  }

  return (
    <g data-slot="chart-labels" className="fill-muted-foreground text-[11px]">
      {data.map((row, index) => (
        <text
          key={`${String(row[xKey])}-${index}`}
          x={geometry.xAt(index)}
          y={geometry.height - 8}
          textAnchor="middle"
        >
          {String(row[xKey])}
        </text>
      ))}
    </g>
  )
}

/**
 * Value for the point under the pointer.
 */
const ChartTooltip = () => {
  const { data, xKey, yKey, label, geometry, activeIndex } = useChart()
  if (!geometry || activeIndex === null) {
    return null
  }
  const row = data[activeIndex]
  const value = row ? readNumber(row[yKey]) : null
  if (!row || value === null) {
    return null
  }
  const left = geometry.xAt(activeIndex)
  const top = geometry.yAt(value)

  return (
    <div
      data-slot="chart-tooltip"
      className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-full rounded-md border border-border bg-popover px-2 py-1 text-xs text-popover-foreground"
      style={{ left, top: Math.max(0, top - 10) }}
    >
      <p className="text-muted-foreground">{String(row[xKey])}</p>
      <p className="font-medium tabular-nums">
        {label} {formatValue(value)}
      </p>
    </div>
  )
}

export { Chart, ChartArea, useChart }
export type { ChartDatum, ChartProps }
