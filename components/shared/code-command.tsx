"use client"

import { Tabs } from "@base-ui/react/tabs"
import { Check, Clipboard } from "lucide-react"
import { useEffect, useState } from "react"

import { Button } from "@/components/ui/button"
import { useCopyToClipboard } from "@/hooks/use-copy-to-clipboard"
import {
  highlightDocsCode,
  type HighlightedLine,
} from "@/lib/docs-code-highlight"
import { PACKAGE_MANAGERS, type PackageManager } from "@/lib/shadcn-commands"
import { cn } from "@/lib/utils"

type CodeCommandProps = {
  /** Command string per package manager. */
  readonly commands: Readonly<Record<PackageManager, string>>
  /** Accessible label for the command block. */
  readonly label?: string
  readonly className?: string
  readonly defaultManager?: PackageManager
}

const isPackageManager = (value: unknown): value is PackageManager =>
  value === "pnpm" || value === "npm" || value === "yarn" || value === "bun"

/**
 * Package-manager tabs + copy command block.
 * Shared site UI — not part of the @nk registry.
 */
const CodeCommand = ({
  commands,
  label = "Command",
  className,
  defaultManager = "pnpm",
}: CodeCommandProps) => {
  const [manager, setManager] = useState<PackageManager>(defaultManager)
  const { copyToClipboard, isCopied } = useCopyToClipboard()
  const command = commands[manager]
  const [highlightedLines, setHighlightedLines] = useState<
    readonly HighlightedLine[] | null
  >(null)

  useEffect(() => {
    let cancelled = false

    void highlightDocsCode(command, "bash")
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
  }, [command])

  const handleCopy = () => {
    void copyToClipboard(command)
  }

  return (
    <div
      className={cn(
        "overflow-hidden rounded-lg border border-border bg-background",
        className
      )}
      data-nk-code=""
    >
      <Tabs.Root
        value={manager}
        onValueChange={(value) => {
          if (isPackageManager(value)) {
            setManager(value)
          }
        }}
      >
        <div className="flex items-center justify-between gap-2 border-b border-border px-2 sm:px-3">
          <Tabs.List
            aria-label={`${label} package manager`}
            className="flex min-w-0 flex-1 gap-0.5 overflow-x-auto py-1.5 no-scrollbar"
          >
            {PACKAGE_MANAGERS.map((id) => (
              <Tabs.Tab
                key={id}
                value={id}
                className={cn(
                  "rounded-md px-2.5 py-1 text-xs font-medium transition-colors",
                  "text-muted-foreground hover:text-foreground",
                  "data-selected:bg-muted data-selected:text-foreground"
                )}
              >
                {id}
              </Tabs.Tab>
            ))}
          </Tabs.List>
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            className="shrink-0"
            onClick={handleCopy}
            aria-label={isCopied ? "Command copied" : "Copy command"}
          >
            {isCopied ? <Check aria-hidden="true" /> : <Clipboard aria-hidden="true" />}
          </Button>
        </div>
      </Tabs.Root>
      <pre className="min-w-0 overflow-x-auto px-3 py-3 font-mono text-xs leading-relaxed sm:px-4 sm:py-3.5 sm:text-[0.8125rem]">
        <code>
          {highlightedLines ? (
            highlightedLines.map((line, index) => (
              <span key={`cmd-${index}`} className="block whitespace-pre">
                {line.tokens.map((token, tokenIndex) => (
                  <span
                    key={`${index}-${tokenIndex}-${token.offset}`}
                    style={{ color: token.color }}
                  >
                    {token.content}
                  </span>
                ))}
              </span>
            ))
          ) : (
            <span className="whitespace-pre text-muted-foreground">{command}</span>
          )}
        </code>
      </pre>
    </div>
  )
}

export { CodeCommand }
export type { CodeCommandProps }
