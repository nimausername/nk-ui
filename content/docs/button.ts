/**
 * Button component docs — markdown for Copy Page / AI.
 */

export const buttonDocsTitle = "Button"

export const buttonDocsDescription =
  "Actions with nk black/white styles — variants, sizes, and loading. Progress lives on Progress Button."

/** Editorial last-updated date for the docs header (`YYYY-MM-DD`). */
export const buttonDocsUpdatedAt = "2026-12-14"

export const buttonDocsMarkdown = `# Button

${buttonDocsDescription}

## Install

Requires the general [@nk registry setup](/docs/installation) once. Then:

\`\`\`bash
pnpm dlx shadcn@latest add @nk/button
\`\`\`

## Usage

\`\`\`tsx
import { Button } from "@/components/ui/button"

export function Example() {
  return <Button>Continue</Button>
}
\`\`\`

## Notes

- Built on Base UI (\`@base-ui/react\`).
- Themes with nk black/white CSS variables (light/dark).
- Live previews (variants, sizes, loading, RTL) are on the docs page.
- For download progress, see [\`Progress Button\`](/docs/composites/progress-button) under Composites (\`@nk/progress-button\`).
`
