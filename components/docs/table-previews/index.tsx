"use client"

import { docsType } from "@/lib/docs-typography"
import { TableBadgesPreview } from "@/components/docs/table-previews/badges"
import { TableEmptyPreview } from "@/components/docs/table-previews/empty"
import { TableInCardPreview } from "@/components/docs/table-previews/in-card"
import { TableLoadingPreview } from "@/components/docs/table-previews/loading"
import { TableRowActionsPreview } from "@/components/docs/table-previews/row-actions"
import { TableSelectionPreview } from "@/components/docs/table-previews/selection"
import { TableStructurePreviews } from "@/components/docs/table-previews/structure"
import { TableWithPaginationPreview } from "@/components/docs/table-previews/with-pagination"
import { Tabs, TabsContent } from "@/components/ui/tabs"
import { DocsCategoryTabsList, DocsCategoryTabsTrigger } from "@/components/docs/docs-category-tabs"

/**
 * Table docs examples — one category at a time so the page stays scannable.
 * Structure is the default; Patterns and Compositions stay one click away.
 */
const TablePreviews = () => {
  return (
    <Tabs defaultValue="structure">
      <DocsCategoryTabsList>
          <DocsCategoryTabsTrigger value="structure">Structure</DocsCategoryTabsTrigger>
          <DocsCategoryTabsTrigger value="patterns">Patterns</DocsCategoryTabsTrigger>
          <DocsCategoryTabsTrigger value="compositions">Compositions</DocsCategoryTabsTrigger>
        </DocsCategoryTabsList>

      <TabsContent value="structure" className="space-y-10">
        <p className={docsType.body}>
          Structure and the API surface — basic, caption, and footer.
        </p>
        <TableStructurePreviews />
      </TabsContent>

      <TabsContent value="patterns" className="space-y-10">
        <p className={docsType.body}>
          Row affordances — badges, selection, empty, loading, and row actions.
        </p>
        <TableBadgesPreview />
        <TableSelectionPreview />
        <TableEmptyPreview />
        <TableLoadingPreview />
        <TableRowActionsPreview />
      </TabsContent>

      <TabsContent value="compositions" className="space-y-10">
        <p className={docsType.body}>
          Product shells — Card chrome and Pagination footers.
        </p>
        <TableInCardPreview />
        <TableWithPaginationPreview />
      </TabsContent>
    </Tabs>
  )
}

export { TablePreviews }
