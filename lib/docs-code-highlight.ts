import {
  createCssVariablesTheme,
  createHighlighter,
  type Highlighter,
  type ThemedToken,
} from "shiki"

/** Languages used in docs install commands and preview source. */
type DocsCodeLang = "tsx" | "typescript" | "bash" | "shellscript" | "json" | "css"

type HighlightedLine = {
  readonly tokens: readonly ThemedToken[]
}

const docsTheme = createCssVariablesTheme({
  name: "nk-docs",
  variablePrefix: "--nk-code-",
  fontStyle: true,
})

let highlighterPromise: Promise<Highlighter> | null = null

/**
 * Lazy singleton Shiki highlighter for docs-only code panels.
 */
const getDocsHighlighter = () => {
  if (!highlighterPromise) {
    highlighterPromise = createHighlighter({
      themes: [docsTheme],
      langs: ["tsx", "typescript", "bash", "shellscript", "json", "css"],
    })
  }

  return highlighterPromise
}

/**
 * Maps a loose lang hint to a loaded Shiki language id.
 */
const resolveLang = (lang: string): DocsCodeLang => {
  const normalized = lang.trim().toLowerCase()

  if (normalized === "ts" || normalized === "typescript") return "typescript"
  if (normalized === "tsx" || normalized === "jsx" || normalized === "js") return "tsx"
  if (normalized === "bash" || normalized === "sh" || normalized === "shell") {
    return "bash"
  }
  if (normalized === "json") return "json"
  if (normalized === "css") return "css"

  return "tsx"
}

/**
 * Tokenizes source for docs preview / command panels (theme via CSS variables).
 */
const highlightDocsCode = async (
  code: string,
  lang: string = "tsx"
): Promise<readonly HighlightedLine[]> => {
  const highlighter = await getDocsHighlighter()
  const trimmed = code.replace(/^\n+|\n+$/g, "")
  const { tokens } = highlighter.codeToTokens(trimmed, {
    lang: resolveLang(lang),
    theme: "nk-docs",
  })

  return tokens.map((line) => ({ tokens: line }))
}

export { highlightDocsCode, resolveLang }
export type { DocsCodeLang, HighlightedLine }
