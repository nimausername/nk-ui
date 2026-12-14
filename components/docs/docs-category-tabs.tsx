"use client"

import type { ComponentProps } from "react"

import { TabsList, TabsTrigger } from "@/components/ui/tabs"
import { cn } from "@/lib/utils"

type DocsCategoryTabsListProps = ComponentProps<typeof TabsList>
type DocsCategoryTabsTriggerProps = ComponentProps<typeof TabsTrigger>

/**
 * Quiet docs category switcher — underline row, not sticky pill chrome.
 * Docs-site only; not part of the @nk registry.
 */
const DocsCategoryTabsList = ({
  className,
  ...props
}: DocsCategoryTabsListProps) => {
  return (
    <TabsList
      data-slot="docs-category-tabs-list"
      className={cn(
        "h-auto w-full justify-start gap-5 rounded-none border-b border-border bg-transparent p-0 text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

/**
 * Category trigger — active state is a hairline underline only.
 */
const DocsCategoryTabsTrigger = ({
  className,
  ...props
}: DocsCategoryTabsTriggerProps) => {
  return (
    <TabsTrigger
      data-slot="docs-category-tabs-trigger"
      className={cn(
        "-mb-px h-auto flex-none rounded-none border-b-2 border-transparent bg-transparent px-0 pb-2.5 pt-0 shadow-none",
        "hover:text-foreground",
        "data-active:border-foreground data-active:bg-transparent data-active:text-foreground data-active:shadow-none",
        className
      )}
      {...props}
    />
  )
}

export { DocsCategoryTabsList, DocsCategoryTabsTrigger }
export type { DocsCategoryTabsListProps, DocsCategoryTabsTriggerProps }
