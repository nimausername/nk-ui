/**
 * Card component docs — markdown for Copy Page / AI.
 */

export const cardDocsTitle = "Card"

export const cardDocsDescription =
  "Bordered surface for grouped UI — compose header, content, and footer."

/** Editorial last-updated date for the docs header (`YYYY-MM-DD`). */
export const cardDocsUpdatedAt = "2026-12-14"

export const cardDocsMarkdown = `# Card

${cardDocsDescription}

## Install

Requires the general [@nk registry setup](/docs/installation) once. Then:

\`\`\`bash
pnpm dlx shadcn@latest add @nk/card
\`\`\`

## Usage

\`\`\`tsx
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export function Example() {
  return (
    <Card className="max-w-sm">
      <CardHeader>
        <CardTitle>Notifications</CardTitle>
        <CardDescription>You have 3 unread messages.</CardDescription>
      </CardHeader>
      <CardContent>
        Review alerts from the last 24 hours.
      </CardContent>
      <CardFooter>
        <Button type="button">Open inbox</Button>
      </CardFooter>
    </Card>
  )
}
\`\`\`

## Composition

- \`Card\` — bordered surface root; owns section gap.
- \`CardHeader\` — with \`CardTitle\`, \`CardDescription\`, optional \`CardAction\`.
- \`CardContent\` — body below the header.
- \`CardFooter\` — actions; includes a default gap.

\`CardDescription\` stays in the header. \`CardAction\` sits in the header’s end column.

## Patterns

- Settings / forms: \`gap-0 py-0\` plus \`border-b\` / \`border-t\` on header and footer.
- Footer actions: outline + primary.
- Stat: one tabular figure, label, quiet delta.
- Quote: one line + attribution; script face on key words only.
- Pricing: plan, price, three lines, one button.
- Media: cover, background, inset, horizontal, blend, compact — swap demo mist for product imagery.

Live previews on the docs page are grouped as Structure, Product, and Media.
`
