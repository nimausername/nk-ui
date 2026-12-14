import type { ReactNode } from "react"

import { DocsSidebar } from "@/components/docs/docs-sidebar"

type DocsLayoutProps = {
  readonly children: ReactNode
}

/**
 * Shared docs chrome with sidebar navigation.
 * Desktop: DocsSidebar. Mobile: same catalog lives in SiteMobileMenu.
 */
export default function DocsLayout({ children }: DocsLayoutProps) {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-1 gap-8 px-4 py-6 sm:gap-10 sm:px-6 sm:py-10 lg:gap-12">
      <DocsSidebar className="hidden md:block" />
      <div className="min-w-0 flex-1 pb-16">{children}</div>
    </div>
  )
}
