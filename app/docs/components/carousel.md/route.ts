import { carouselDocsMarkdown } from "@/content/docs/carousel"

/**
 * Raw Carousel docs markdown for AI tools and “View as Markdown”.
 */
export const GET = () => {
  return new Response(carouselDocsMarkdown, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  })
}
