import { describe, expect, it } from "vitest"

import { Chart, ChartArea } from "@/components/ui/chart"
import { render, screen } from "@/test/render"

const data = [
  { month: "Jan", visitors: 120 },
  { month: "Feb", visitors: 180 },
  { month: "Mar", visitors: 150 },
] as const

describe("Chart", () => {
  it("names the chart and keeps the plot left to right", () => {
    render(
      <Chart data={data} x="month" y="visitors" label="Visitors">
        <ChartArea />
      </Chart>
    )

    const chart = screen.getByRole("group", { name: "Visitors" })
    expect(chart).toHaveAttribute("data-slot", "chart")
    expect(chart).toHaveAttribute("dir", "ltr")
  })

  it("exposes the series as a table for assistive tech", () => {
    render(
      <Chart data={data} x="month" y="visitors" label="Visitors">
        <ChartArea />
      </Chart>
    )

    expect(screen.getByRole("row", { name: "Jan 120" })).toBeInTheDocument()
    expect(screen.getByRole("row", { name: "Mar 150" })).toBeInTheDocument()
  })
})
