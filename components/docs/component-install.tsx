import Link from "next/link"

import { docsType } from "@/lib/docs-typography"
import { CodeCommand } from "@/components/shared/code-command"
import { shadcnCommands } from "@/lib/shadcn-commands"

type ComponentInstallProps = {
  /** Registry item name without the `@nk/` prefix, e.g. `button`. */
  readonly name: string
}

/**
 * Shared Install section for component docs — same CodeCommand as Installation.
 */
const ComponentInstall = ({ name }: ComponentInstallProps) => {
  return (
    <section className={docsType.sectionStack}>
      <h2 className={docsType.section}>Install</h2>
      <p className={docsType.body}>
        Requires the general{" "}
        <Link href="/docs/installation" className="underline underline-offset-4">
          @nk registry setup
        </Link>{" "}
        once. Then:
      </p>
      <CodeCommand
        label={`Install @nk/${name}`}
        commands={shadcnCommands(`shadcn@latest add @nk/${name}`)}
      />
    </section>
  )
}

export { ComponentInstall }
export type { ComponentInstallProps }
