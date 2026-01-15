"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Plus } from "lucide-react"
import { getInvoices, type Invoice } from "@/lib/client-storage"
import { CreateInvoiceDialog } from "./create-invoice-dialog"

export function InvoiceManager() {
  const [invoices, setInvoices] = useState<Invoice[]>([])
  const [showCreateDialog, setShowCreateDialog] = useState(false)

  useEffect(() => {
    setInvoices(getInvoices())
  }, [])

  const handleInvoiceSaved = () => {
    setInvoices(getInvoices())
    setShowCreateDialog(false)
  }

  const getStatusColor = (status: Invoice["status"]) => {
    switch (status) {
      case "draft":
        return "bg-muted text-muted-foreground"
      case "sent":
        return "bg-blue-500/10 text-blue-500"
      case "paid":
        return "bg-green-500/10 text-green-500"
      case "overdue":
        return "bg-red-500/10 text-red-500"
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Invoices</CardTitle>
              <CardDescription>Create and track invoices for completed work</CardDescription>
            </div>
            <Button onClick={() => setShowCreateDialog(true)} className="gap-2">
              <Plus className="h-4 w-4" />
              New Invoice
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {invoices.map((invoice) => (
              <Card key={invoice.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">{invoice.invoiceNumber}</CardTitle>
                      <CardDescription className="mt-1">
                        {invoice.clientName} - {invoice.projectName}
                      </CardDescription>
                    </div>
                    <Badge className={getStatusColor(invoice.status)}>{invoice.status}</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 md:grid-cols-4">
                    <div>
                      <div className="text-sm text-muted-foreground">Total Amount</div>
                      <div className="text-lg font-semibold">${invoice.total.toLocaleString()}</div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">Due Date</div>
                      <div className="font-medium">{new Date(invoice.dueDate).toLocaleDateString()}</div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">Line Items</div>
                      <div className="font-medium">{invoice.lineItems.length}</div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">Created</div>
                      <div className="font-medium">{new Date(invoice.createdAt).toLocaleDateString()}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
            {invoices.length === 0 && (
              <div className="py-12 text-center text-muted-foreground">
                No invoices yet. Create your first invoice to get started.
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      <CreateInvoiceDialog open={showCreateDialog} onOpenChange={setShowCreateDialog} onSaved={handleInvoiceSaved} />
    </div>
  )
}
