"use client"

import Link from "next/link"
import type { ComponentType, SVGProps } from "react"

import { NextjsIcon, ReactIcon, ViteIcon } from "@/components/docs/framework-icons"
import { DocsRailSidebar } from "@/components/docs/docs-rail-sidebar"
import { NkMark } from "@/components/site/nk-mark"
import {
  componentItems,
  compositeItems,
  docsGuideItems,
  installationFrameworkItems,
} from "@/config/docs"
import { cn } from "@/lib/utils"

type IconProps = SVGProps<SVGSVGElement>

const frameworkIcons: Record<string, ComponentType<IconProps>> = {
  "/docs/installation/next": NextjsIcon,
  "/docs/installation/vite": ViteIcon,
  "/docs/installation/manual": ReactIcon,
}

type DocsSidebarProps = {
  readonly className?: string
}

/** Stable Components rail items (module scope — same on server and client). */
const componentNavItems = [
  { label: "All components", href: "/docs/components" },
  ...componentItems.map((item) => ({
    label: item.title,
    href: item.href,
  })),
] as const

/** Stable Composites rail items (module scope — same on server and client). */
const compositeNavItems = [
  { label: "All composites", href: "/docs/composites" },
  ...compositeItems.map((item) => ({
    label: item.title,
    href: item.href,
  })),
] as const

/**
 * Docs-site sidebar. Uses the internal `DocsRailSidebar` fork — not the
 * publishable `@nk/rail-sidebar` composite.
 * Page-level crumbs live on the article; the rail stays navigation-only.
 */
const DocsSidebar = ({ className }: DocsSidebarProps) => {
  const guideItems = docsGuideItems.map((item) => {
    if (item.href !== "/docs/installation") {
      return { label: item.title, href: item.href }
    }

    return {
      label: item.title,
      href: item.href,
      items: installationFrameworkItems.map((framework) => {
        const Icon = frameworkIcons[framework.href]

        return {
          label: framework.title,
          href: framework.href,
          icon: Icon ? <Icon aria-hidden="true" /> : undefined,
        }
      }),
    }
  })

  return (
    <aside
      className={cn(
        "sticky top-16 z-30 h-[calc(100dvh-4rem)] w-56 shrink-0 space-y-8 self-start overflow-y-auto overscroll-contain pb-10 no-scrollbar scroll-fade",
        className
      )}
    >
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm font-medium text-foreground transition-opacity hover:opacity-80"
        aria-label="nk home"
      >
        <NkMark size="sm" />
        <span>nk</span>
      </Link>

      <DocsRailSidebar label="Getting started" items={guideItems} />
      <DocsRailSidebar
        key={componentNavItems.map((item) => item.href).join("|")}
        label="Components"
        items={componentNavItems}
      />
      <DocsRailSidebar
        key={compositeNavItems.map((item) => item.href).join("|")}
        label="Composites"
        items={compositeNavItems}
      />
    </aside>
  )
}

export { DocsSidebar }
