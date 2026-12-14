"use client"

import { DocsComposition } from "@/components/docs/docs-composition"
import { docsType } from "@/lib/docs-typography"
import { ComponentPreview } from "@/components/docs/component-preview"
import {
  formatDocsMoney,
  invoices,
  invoiceTotal,
  statusLabel,
} from "@/components/docs/table-previews/shared"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

/**
 * Core Table structure previews — anatomy, basic, caption, footer.
 */
const TableStructurePreviews = () => {
  return (
    <>
            <DocsComposition
        items={[
          {
            part: "Table",
            role: "Scroll wrapper + native table — className lands on the table.",
          },
          {
            part: "TableHeader",
            role: "With TableBody and TableFooter.",
          },
          {
            part: "TableRow",
            role: "TableHead, TableCell, and TableCaption.",
          },
        ]}
      />

      <section className="space-y-4">
        <h2 className={docsType.section}>Basic</h2>
        <p className={docsType.body}>
          Header + body rows. Cells are nowrap — overflow scrolls sideways.
        </p>
        <ComponentPreview
          className="w-full"
          code={`import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

export function TableBasic() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Invoice</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="text-end">Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell className="font-medium">INV-001</TableCell>
          <TableCell>Paid</TableCell>
          <TableCell className="text-end">$250</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  )
}`}
        >
          {(direction) => {
            const isRtl = direction === "rtl"
            return (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>{isRtl ? "فاکتور" : "Invoice"}</TableHead>
                    <TableHead>{isRtl ? "وضعیت" : "Status"}</TableHead>
                    <TableHead className="text-end">
                      {isRtl ? "مبلغ" : "Amount"}
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {invoices.slice(0, 3).map((invoice) => (
                    <TableRow key={invoice.id}>
                      <TableCell className="font-medium">{invoice.id}</TableCell>
                      <TableCell>
                        {statusLabel(invoice.status, direction)}
                      </TableCell>
                      <TableCell className="text-end">
                        {formatDocsMoney(invoice.amount, direction)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )
          }}
        </ComponentPreview>
      </section>

      <section className="space-y-4">
        <h2 className={docsType.section}>Caption</h2>
        <p className={docsType.body}>
          <code className={docsType.inlineCode}>TableCaption</code>{" "}
          sits below the table and names it for assistive tech.
        </p>
        <ComponentPreview
          className="w-full"
          code={`import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

export function TableWithCaption() {
  return (
    <Table>
      <TableCaption>A list of recent invoices.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Invoice</TableHead>
          <TableHead>Customer</TableHead>
          <TableHead className="text-end">Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell className="font-medium">INV-001</TableCell>
          <TableCell>Ada Lovelace</TableCell>
          <TableCell className="text-end">$250</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  )
}`}
        >
          {(direction) => {
            const isRtl = direction === "rtl"
            return (
              <Table>
                <TableCaption>
                  {isRtl
                    ? "فهرست فاکتورهای اخیر."
                    : "A list of recent invoices."}
                </TableCaption>
                <TableHeader>
                  <TableRow>
                    <TableHead>{isRtl ? "فاکتور" : "Invoice"}</TableHead>
                    <TableHead>{isRtl ? "مشتری" : "Customer"}</TableHead>
                    <TableHead className="text-end">
                      {isRtl ? "مبلغ" : "Amount"}
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {invoices.slice(0, 2).map((invoice) => (
                    <TableRow key={invoice.id}>
                      <TableCell className="font-medium">{invoice.id}</TableCell>
                      <TableCell>
                        {isRtl
                          ? invoice.customer === "Ada Lovelace"
                            ? "آدا لاولیس"
                            : "گریس هاپر"
                          : invoice.customer}
                      </TableCell>
                      <TableCell className="text-end">
                        {formatDocsMoney(invoice.amount, direction)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )
          }}
        </ComponentPreview>
      </section>

      <section className="space-y-4">
        <h2 className={docsType.section}>Footer</h2>
        <p className={docsType.body}>
          Totals and summary rows live in{" "}
          <code className={docsType.inlineCode}>TableFooter</code>.
        </p>
        <ComponentPreview
          className="w-full"
          code={`import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

export function TableWithFooter() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Invoice</TableHead>
          <TableHead className="text-end">Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>{/* rows */}</TableBody>
      <TableFooter>
        <TableRow>
          <TableCell>Total</TableCell>
          <TableCell className="text-end">$1,200</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  )
}`}
        >
          {(direction) => {
            const isRtl = direction === "rtl"
            return (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>{isRtl ? "فاکتور" : "Invoice"}</TableHead>
                    <TableHead>{isRtl ? "وضعیت" : "Status"}</TableHead>
                    <TableHead className="text-end">
                      {isRtl ? "مبلغ" : "Amount"}
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {invoices.map((invoice) => (
                    <TableRow key={invoice.id}>
                      <TableCell className="font-medium">{invoice.id}</TableCell>
                      <TableCell>
                        {statusLabel(invoice.status, direction)}
                      </TableCell>
                      <TableCell className="text-end">
                        {formatDocsMoney(invoice.amount, direction)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
                <TableFooter>
                  <TableRow>
                    <TableCell colSpan={2}>
                      {isRtl ? "جمع" : "Total"}
                    </TableCell>
                    <TableCell className="text-end">
                      {formatDocsMoney(invoiceTotal, direction)}
                    </TableCell>
                  </TableRow>
                </TableFooter>
              </Table>
            )
          }}
        </ComponentPreview>
      </section>
    </>
  )
}

export { TableStructurePreviews }
