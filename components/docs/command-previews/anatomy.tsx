import { DocsComposition } from "@/components/docs/docs-composition"

/**
 * Composition map for Command docs — no live preview.
 */
const CommandAnatomyPreview = () => {
  return (
    <DocsComposition
      items={[
          {
            part: "Command",
            role: "Filter root — value, shouldFilter, filter, loop.",
          },
          {
            part: "CommandDialog",
            role: "Dialog palette shell — open / onOpenChange.",
          },
          {
            part: "CommandInput",
            role: "With CommandList — search field and results.",
          },
          {
            part: "CommandEmpty",
            role: "With CommandLoading — no-match and async states.",
          },
          {
            part: "CommandGroup",
            role: "CommandItem, Separator, Shortcut — sections and rows.",
          },
        ]}
      />
  )
}

export { CommandAnatomyPreview }
