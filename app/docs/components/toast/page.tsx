import { ComponentInstall } from "@/components/docs/component-install"
import { DocsCopyPage } from "@/components/docs/docs-copy-page"
import { DocsArticleHeader } from "@/components/docs/docs-article-header"
import { docsType } from "@/lib/docs-typography"
import { DocsStep, DocsSteps } from "@/components/docs/docs-steps"
import { ToastPreviews } from "@/components/docs/toast-previews"
import { siteConfig } from "@/config/site"
import {
  toastDocsDescription,
  toastDocsMarkdown,
  toastDocsTitle,
  toastDocsUpdatedAt,
} from "@/content/docs/toast"

/**
 * Toast component detail page.
 */
export default function ToastDocsPage() {
  return (
    <article className="space-y-12">
      <DocsArticleHeader
        breadcrumb={{ label: "Components", href: "/docs/components" }}
        title={toastDocsTitle}
        description={toastDocsDescription}
        updatedAt={toastDocsUpdatedAt}
        actions={
          <DocsCopyPage
              page={toastDocsMarkdown}
              url={`${siteConfig.url}/docs/components/toast`}
              markdownUrl="/docs/components/toast.md"
              className="shrink-0"
            />
        }
      />

      <ComponentInstall name="toast" />

      <section className="space-y-6">
        <div className="space-y-2">
          <h2 className={docsType.section}>Setup</h2>
          <p className={docsType.body}>
            Toast is not a drop-in widget — install it, mount{" "}
            <code className={docsType.inlineCode}>Toaster</code>{" "}
            once, then fire notifications from anywhere with{" "}
            <code className={docsType.inlineCode}>toast</code>.
          </p>
        </div>

        <DocsSteps>
          <DocsStep step={1} title="Mount Toaster once near the root">
            <p>
              Wrap your app (layout, providers, or root shell). One host is enough —
              do not nest multiple default{" "}
              <code className={docsType.inlineCode}>Toaster</code>s that
              share the same manager.
            </p>
            <pre className="overflow-x-auto rounded-md border border-border bg-card p-4 text-sm text-foreground">
              <code>{`// app/layout.tsx (Next.js) or your root providers
import { Toaster } from "@/components/ui/toast"

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <Toaster placement="bottom-right" timeout={5000} limit={3}>
          {children}
        </Toaster>
      </body>
    </html>
  )
}`}</code>
            </pre>
            <ul className="list-disc space-y-1 ps-5">
              <li>
                <code className={docsType.inlineCode}>placement</code> —{" "}
                <code className={docsType.inlineCode}>bottom-right</code>{" "}
                (default),{" "}
                <code className={docsType.inlineCode}>top-left</code>,{" "}
                <code className={docsType.inlineCode}>top-center</code>,{" "}
                <code className={docsType.inlineCode}>top-right</code>,{" "}
                <code className={docsType.inlineCode}>bottom-left</code>,{" "}
                <code className={docsType.inlineCode}>bottom-center</code>
              </li>
              <li>
                <code className={docsType.inlineCode}>timeout</code> — ms
                before auto-dismiss (default{" "}
                <code className={docsType.inlineCode}>5000</code>)
              </li>
              <li>
                <code className={docsType.inlineCode}>limit</code> — max
                visible toasts (default{" "}
                <code className={docsType.inlineCode}>3</code>)
              </li>
            </ul>
          </DocsStep>

          <DocsStep step={2} title="Call toast from anywhere">
            <p>
              Import the shared{" "}
              <code className={docsType.inlineCode}>toast</code> manager —
              it matches the default{" "}
              <code className={docsType.inlineCode}>Toaster</code>. Works in
              client components, event handlers, and after mutations.
            </p>
            <pre className="overflow-x-auto rounded-md border border-border bg-card p-4 text-sm text-foreground">
              <code>{`import { toast } from "@/components/ui/toast"

toast.add({
  type: "success",
  title: "Saved",
  description: "Your changes are live.",
})`}</code>
            </pre>
          </DocsStep>

          <DocsStep step={3} title="Use the right pattern for the job">
            <ul className="list-disc space-y-2 ps-5">
              <li>
                <strong className="font-medium text-foreground">Status feedback</strong>{" "}
                —{" "}
                <code className={docsType.inlineCode}>
                  toast.add({`{ type, title, description? }`})
                </code>{" "}
                with{" "}
                <code className={docsType.inlineCode}>success</code>,{" "}
                <code className={docsType.inlineCode}>info</code>,{" "}
                <code className={docsType.inlineCode}>warning</code>, or{" "}
                <code className={docsType.inlineCode}>error</code>
              </li>
              <li>
                <strong className="font-medium text-foreground">Async work</strong> —{" "}
                <code className={docsType.inlineCode}>toast.promise</code>{" "}
                for loading → success / error (always handle rejections on the
                promise)
              </li>
              <li>
                <strong className="font-medium text-foreground">Undo / CTA</strong> —{" "}
                pass{" "}
                <code className={docsType.inlineCode}>actionProps</code> and
                keep the returned id for{" "}
                <code className={docsType.inlineCode}>toast.close(id)</code>
              </li>
              <li>
                <strong className="font-medium text-foreground">Sticky loading</strong>{" "}
                —{" "}
                <code className={docsType.inlineCode}>
                  type: &quot;loading&quot;
                </code>
                ,{" "}
                <code className={docsType.inlineCode}>timeout: 0</code>, then{" "}
                <code className={docsType.inlineCode}>toast.update</code> or{" "}
                <code className={docsType.inlineCode}>toast.close</code>
              </li>
              <li>
                <strong className="font-medium text-foreground">Urgent a11y</strong> —{" "}
                <code className={docsType.inlineCode}>
                  priority: &quot;high&quot;
                </code>{" "}
                for critical errors
              </li>
            </ul>
            <pre className="overflow-x-auto rounded-md border border-border bg-card p-4 text-sm text-foreground">
              <code>{`// Async
void toast.promise(save(), {
  loading: "Saving…",
  success: "Saved",
  error: "Could not save",
})

// Action + close by id
const id = toast.add({
  type: "info",
  title: "File deleted",
  actionProps: {
    children: "Undo",
    onClick() {
      toast.close(id)
    },
  },
})`}</code>
            </pre>
          </DocsStep>

          <DocsStep step={4} title="Keep one manager per app">
            <p>
              The exported{" "}
              <code className={docsType.inlineCode}>toast</code> is wired to
              the default{" "}
              <code className={docsType.inlineCode}>Toaster</code>. Only use{" "}
              <code className={docsType.inlineCode}>
                createToastManager()
              </code>{" "}
              when you need a second, isolated stack (docs demos do this for
              placement playgrounds).
            </p>
            <p>
              Ensure your theme defines{" "}
              <code className={docsType.inlineCode}>--success</code> if you
              use success toasts (nk themes include it). Swipe to dismiss; hover the
              stack to expand collapsed items.
            </p>
          </DocsStep>
        </DocsSteps>
      </section>

      <section className="space-y-3">
        <h2 className={docsType.section}>API checklist</h2>
        <ul className="list-disc space-y-1 ps-5 text-sm text-muted-foreground">
          <li>
            <code className={docsType.inlineCode}>Toaster</code> —{" "}
            <code className={docsType.inlineCode}>placement</code>,{" "}
            <code className={docsType.inlineCode}>timeout</code>,{" "}
            <code className={docsType.inlineCode}>limit</code>,{" "}
            <code className={docsType.inlineCode}>toastManager</code>
          </li>
          <li>
            <code className={docsType.inlineCode}>toast.add</code> /{" "}
            <code className={docsType.inlineCode}>update</code> /{" "}
            <code className={docsType.inlineCode}>close</code> /{" "}
            <code className={docsType.inlineCode}>promise</code>
          </li>
          <li>
            Types:{" "}
            <code className={docsType.inlineCode}>success</code>,{" "}
            <code className={docsType.inlineCode}>info</code>,{" "}
            <code className={docsType.inlineCode}>warning</code>,{" "}
            <code className={docsType.inlineCode}>error</code>,{" "}
            <code className={docsType.inlineCode}>loading</code>
          </li>
          <li>
            Optional{" "}
            <code className={docsType.inlineCode}>actionProps</code>,{" "}
            <code className={docsType.inlineCode}>
              priority=&quot;high&quot;
            </code>
          </li>
        </ul>
      </section>

      <ToastPreviews />
    </article>
  )
}
