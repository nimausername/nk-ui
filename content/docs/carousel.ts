/**
 * Carousel component docs — markdown for Copy Page / AI.
 */

export const carouselDocsTitle = "Carousel"

export const carouselDocsDescription =
  "Slide through a set of items with previous and next controls."

/** Editorial last-updated date for the docs header (`YYYY-MM-DD`). */
export const carouselDocsUpdatedAt = "2026-11-26"

export const carouselDocsMarkdown = `# Carousel

${carouselDocsDescription}

## Install

Requires the general [@nk registry setup](/docs/installation) once. Then:

\`\`\`bash
pnpm dlx shadcn@latest add @nk/carousel
\`\`\`

## Usage

\`\`\`tsx
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

export function Example() {
  return (
    <Carousel className="mx-12">
      <CarouselContent>
        <CarouselItem>One</CarouselItem>
        <CarouselItem>Two</CarouselItem>
        <CarouselItem>Three</CarouselItem>
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  )
}
\`\`\`

## Notes

- Built on Embla (\`embla-carousel-react\`).
- \`CarouselPrevious\` sits at the start and \`CarouselNext\` at the end. In RTL those sides swap, and the arrows point with the writing direction.
- Arrow keys move to the previous and next slide. In RTL, Left and Right follow the reading direction.
- Set \`orientation="vertical"\` to stack slides.
- Set a slide's \`basis-*\` class, and \`opts={{ align: "start" }}\`, to show more than one slide.
- \`opts={{ slidesToScroll: 2 }}\` moves a pair. \`opts={{ loop: true }}\` returns to the first slide after the last.
- \`setApi\` receives the Embla API. Use \`selectedScrollSnap\` for a count, and \`scrollTo\` for dots. Both are composed with Button in the docs. They are not separate components.
- Pass \`plugins\` for an Embla plugin such as autoplay. That plugin is a separate package, so the carousel install stays on \`embla-carousel-react\`.
- Give the carousel horizontal padding, or pass \`className\` on the buttons, so the controls are not clipped.
- Live previews are on the docs page: layout (one, several, stacked), motion (loop, a pair), and controls (count, dots).
`
