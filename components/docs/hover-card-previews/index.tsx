"use client"

import { docsType } from "@/lib/docs-typography"
import { HoverCardBasicPreview } from "@/components/docs/hover-card-previews/basic"
import { HoverCardControlledPreview } from "@/components/docs/hover-card-previews/controlled"
import { HoverCardIconPreview } from "@/components/docs/hover-card-previews/icon"
import { HoverCardImageTextPreview } from "@/components/docs/hover-card-previews/image-text"
import { HoverCardInDialogPreview } from "@/components/docs/hover-card-previews/in-dialog"
import { HoverCardMultiTriggerPreview } from "@/components/docs/hover-card-previews/multi-trigger"
import { HoverCardPositionsPreview } from "@/components/docs/hover-card-previews/positions"
import { HoverCardProfilePreview } from "@/components/docs/hover-card-previews/profile"
import { HoverCardReleaseNotesPreview } from "@/components/docs/hover-card-previews/release-notes"
import { HoverCardTimestampPreview } from "@/components/docs/hover-card-previews/timestamp"
import { Tabs, TabsContent } from "@/components/ui/tabs"
import { DocsCategoryTabsList, DocsCategoryTabsTrigger } from "@/components/docs/docs-category-tabs"

/**
 * Hover Card docs examples — one category at a time so the page stays scannable.
 * Preview is the default; Profile, Placement, and Advanced stay one click away.
 */
const HoverCardPreviews = () => {
  return (
    <Tabs defaultValue="preview">
      <DocsCategoryTabsList>
          <DocsCategoryTabsTrigger value="preview">Preview</DocsCategoryTabsTrigger>
          <DocsCategoryTabsTrigger value="profile">Profile</DocsCategoryTabsTrigger>
          <DocsCategoryTabsTrigger value="placement">Placement</DocsCategoryTabsTrigger>
          <DocsCategoryTabsTrigger value="advanced">Advanced</DocsCategoryTabsTrigger>
        </DocsCategoryTabsList>

      <TabsContent value="preview" className="space-y-10">
        <p className={docsType.body}>
          Destination previews — link cards, media captions, and compact icon
          help.
        </p>
        <HoverCardBasicPreview />
        <HoverCardImageTextPreview />
        <HoverCardIconPreview />
      </TabsContent>

      <TabsContent value="profile" className="space-y-10">
        <p className={docsType.body}>
          People surfaces — avatar, bio, and meta.
        </p>
        <HoverCardProfilePreview />
      </TabsContent>

      <TabsContent value="placement" className="space-y-10">
        <p className={docsType.body}>
          Positioning — top, right, bottom, and left.
        </p>
        <HoverCardPositionsPreview />
      </TabsContent>

      <TabsContent value="advanced" className="space-y-10">
        <p className={docsType.body}>
          Controlled open, live timestamps, release notes, multi-trigger
          payloads, and nesting in Dialog.
        </p>
        <HoverCardControlledPreview />
        <HoverCardTimestampPreview />
        <HoverCardReleaseNotesPreview />
        <HoverCardMultiTriggerPreview />
        <HoverCardInDialogPreview />
      </TabsContent>
    </Tabs>
  )
}

export { HoverCardPreviews }
