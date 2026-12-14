"use client"

import { docsType } from "@/lib/docs-typography"
import { ComponentPreview } from "@/components/docs/component-preview"
import { Chart, ChartArea, type ChartDatum } from "@/components/ui/chart"

const visits = [
  { month: "Jan", visitors: 186 },
  { month: "Feb", visitors: 240 },
  { month: "Mar", visitors: 210 },
  { month: "Apr", visitors: 276 },
  { month: "May", visitors: 248 },
  { month: "Jun", visitors: 320 },
  { month: "Jul", visitors: 390 },
] as const satisfies readonly ChartDatum[]

const visitsRtl = [
  { month: "دی", visitors: 186 },
  { month: "بهمن", visitors: 240 },
  { month: "اسفند", visitors: 210 },
  { month: "فروردین", visitors: 276 },
  { month: "اردیبهشت", visitors: 248 },
  { month: "خرداد", visitors: 320 },
  { month: "تیر", visitors: 390 },
] as const satisfies readonly ChartDatum[]

/**
 * One area series, so the motion and the grid can be judged on their own.
 */
const ChartPreviews = () => {
  return (
    <section className="space-y-4">
      <h2 className={docsType.section}>Area</h2>
      <p className={docsType.body}>
        The line draws in. The fill fades to the page. Hover a point to read it.
      </p>
      <ComponentPreview
        code={`import { Chart, ChartArea } from "@/components/ui/chart"

const visits = [
  { month: "Jan", visitors: 186 },
  { month: "Feb", visitors: 240 },
  { month: "Mar", visitors: 210 },
  { month: "Apr", visitors: 276 },
  { month: "May", visitors: 248 },
  { month: "Jun", visitors: 320 },
  { month: "Jul", visitors: 390 },
]

export function ChartAreaExample() {
  return (
    <Chart data={visits} x="month" y="visitors" label="Visitors" className="h-56 w-full max-w-lg">
      <ChartArea />
    </Chart>
  )
}`}
      >
        {(direction) => (
          <Chart
            data={direction === "rtl" ? visitsRtl : visits}
            x="month"
            y="visitors"
            label={direction === "rtl" ? "بازدید" : "Visitors"}
            className="h-56 w-full max-w-lg"
          >
            <ChartArea />
          </Chart>
        )}
      </ComponentPreview>
    </section>
  )
}

export { ChartPreviews }
