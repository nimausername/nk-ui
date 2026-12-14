import { chartDocsMarkdown } from "@/content/docs/chart"

/**
 * Raw Chart docs markdown for AI tools and “View as Markdown”.
 */
export const GET = () => {
  return new Response(chartDocsMarkdown, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  })
}
