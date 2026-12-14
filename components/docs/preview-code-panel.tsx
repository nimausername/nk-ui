"use client"

import { Check, Clipboard, Code2 } from "lucide-react"
import { useEffect, useState } from "react"

import { docsType } from "@/lib/docs-typography"
import { Button } from "@/components/ui/button"
import {
  highlightDocsCode,
  type HighlightedLine,
} from "@/lib/docs-code-highlight"
import { cn } from "@/lib/utils"

type PreviewCodePanelProps = {
  readonly code: string
  /** Shiki language id hint (default `tsx`). */
  readonly lang?: string
}

type TokenSpanProps = {
  readonly content: string
  readonly color?: string
  readonly fontStyle?: number
}

/**
 * Renders one themed token. FontStyle bits match TextMate (italic=1, bold=2).
 */
const TokenSpan = ({ content, color, fontStyle = 0 }: TokenSpanProps) => {
  const italic = (fontStyle & 1) !== 0
  const bold = (fontStyle & 2) !== 0

  return (
    <span
      style={{ color }}
      className={cn(italic && "italic", bold && "font-semibold")}
    >
      {content}
    </span>
  )
}

type CodeLinesProps = {
  readonly lines: readonly string[] | readonly HighlightedLine[]
  readonly highlighted: boolean
}

/**
 * Line-numbered code body (plain fallback or highlighted tokens).
 */
const CodeLines = ({ lines, highlighted }: CodeLinesProps) => {
  return (
    <>
      {lines.map((line, index) => {
        const key = `line-${index}`

        if (!highlighted || typeof line === "string") {
          const text = typeof line === "string" ? line : ""
          return (
            <div key={key} className="flex gap-4">
              <span className="w-6 shrink-0 select-none text-end text-muted-foreground/50">
                {index + 1}
              </span>
              <span className="min-w-0 grow whitespace-pre-wrap text-muted-foreground">
                {text || " "}
              </span>
            </div>
          )
        }

        const tokens = line.tokens

        return (
          <div key={key} className="flex gap-4">
            <span className="w-6 shrink-0 select-none text-end text-muted-foreground/50">
              {index + 1}
            </span>
            <span className="min-w-0 grow whitespace-pre-wrap">
              {tokens.length === 0 ? (
                " "
              ) : (
                tokens.map((token, tokenIndex) => (
                  <TokenSpan
                    key={`${index}-${tokenIndex}-${token.offset}`}
                    content={token.content}
                    color={token.color}
                    fontStyle={token.fontStyle}
                  />
                ))
              )}
            </span>
          </div>
        )
      })}
    </>
  )
}

/**
 * Collapsible example source for docs previews (View Code + Copy).
 * Docs-only — not part of the @nk registry.
 */
const PreviewCodePanel = ({ code, lang = "tsx" }: PreviewCodePanelProps) => {
  const [open, setOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const [highlightedLines, setHighlightedLines] = useState<
    readonly HighlightedLine[] | null
  >(null)

  const plainLines = code.replace(/^\n+|\n+$/g, "").split("\n")

  useEffect(() => {
    let cancelled = false

    void highlightDocsCode(code, lang)
      .then((lines) => {
        if (!cancelled) {
          setHighlightedLines(lines)
        }
      })
      .catch(() => {
        if (!cancelled) {
          setHighlightedLines(null)
        }
      })

    return () => {
      cancelled = true
    }
  }, [code, lang])

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(plainLines.join("\n"))
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1600)
    } catch {
      setCopied(false)
    }
  }

  const handleToggle = () => {
    setOpen((current) => !current)
  }

  const displayLines = highlightedLines ?? plainLines
  const isHighlighted = Boolean(highlightedLines)

  return (
    <div className="relative bg-muted/20" data-nk-code="">
      {!open ? (
        <div className="relative">
          <pre
            aria-hidden="true"
            className="max-h-24 overflow-hidden px-4 py-3 font-mono text-xs leading-6"
          >
            <CodeLines
              lines={
                isHighlighted
                  ? displayLines.slice(0, 4)
                  : plainLines.slice(0, 4)
              }
              highlighted={isHighlighted}
            />
          </pre>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-background to-transparent" />
          <div className="absolute inset-x-0 bottom-3 flex justify-center">
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="pointer-events-auto bg-background"
              onClick={handleToggle}
            >
              <Code2 aria-hidden="true" />
              View Code
            </Button>
          </div>
        </div>
      ) : (
        <div>
          <div className="flex items-center justify-between gap-2 border-b border-border px-3 py-2">
            <p className={docsType.caption}>Source</p>
            <div className="flex items-center gap-2">
              <Button type="button" variant="ghost" size="sm" onClick={handleCopy}>
                {copied ? (
                  <Check aria-hidden="true" />
                ) : (
                  <Clipboard aria-hidden="true" />
                )}
                {copied ? "Copied" : "Copy"}
              </Button>
              <Button type="button" variant="outline" size="sm" onClick={handleToggle}>
                Hide Code
              </Button>
            </div>
          </div>
          <pre className="max-h-[28rem] overflow-auto px-4 py-3 font-mono text-xs leading-6 text-foreground">
            <code>
              <CodeLines lines={displayLines} highlighted={isHighlighted} />
            </code>
          </pre>
        </div>
      )}
    </div>
  )
}

export { PreviewCodePanel }
