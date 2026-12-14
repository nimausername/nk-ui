/**
 * Chart component docs — markdown for Copy Page / AI.
 */

export const chartDocsTitle = "Chart"

export const chartDocsDescription =
  "An area chart with a quiet grid, a line that draws in, and a fill that fades out."

/** Editorial last-updated date for the docs header (`YYYY-MM-DD`). */
export const chartDocsUpdatedAt = "2026-12-14"

export const chartDocsMarkdown = `# Chart

${chartDocsDescription}

## Install

Requires the general [@nk registry setup](/docs/installation) once. Then:

\`\`\`bash
pnpm dlx shadcn@latest add @nk/chart
\`\`\`

## Usage

\`\`\`tsx
import { Chart, ChartArea } from "@/components/ui/chart"

const visits = [
  { month: "Jan", visitors: 186 },
  { month: "Feb", visitors: 305 },
  { month: "Mar", visitors: 237 },
]

export function Example() {
  return (
    <Chart data={visits} x="month" y="visitors" label="Visitors" className="h-56">
      <ChartArea />
    </Chart>
  )
}
\`\`\`

## Notes

- This first chart is one area series. Give the chart a height.
- The plot stays left to right, including on a right-to-left page. Labels can still be Persian.
- The line draws in once. Reduced motion shows the finished chart.
- Hover, or focus the chart and use the arrow keys, to read a point.
- The series is also a table for assistive technology.
`
