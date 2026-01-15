"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Plus } from "lucide-react"
import { getQuotes, type Quote } from "@/lib/client-storage"
import { CreateQuoteDialog } from "./create-quote-dialog"

export function QuoteManager() {
  const [quotes, setQuotes] = useState<Quote[]>([])
  const [showCreateDialog, setShowCreateDialog] = useState(false)

  useEffect(() => {
    setQuotes(getQuotes())
  }, [])

  const handleQuoteSaved = () => {
    setQuotes(getQuotes())
    setShowCreateDialog(false)
  }

  const getStatusColor = (status: Quote["status"]) => {
    switch (status) {
      case "draft":
        return "bg-muted text-muted-foreground"
      case "sent":
        return "bg-blue-500/10 text-blue-500"
      case "accepted":
        return "bg-green-500/10 text-green-500"
      case "rejected":
        return "bg-red-500/10 text-red-500"
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Quotes</CardTitle>
              <CardDescription>Create and manage project quotes for clients</CardDescription>
            </div>
            <Button onClick={() => setShowCreateDialog(true)} className="gap-2">
              <Plus className="h-4 w-4" />
              New Quote
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {quotes.map((quote) => (
              <Card key={quote.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">{quote.quoteNumber}</CardTitle>
                      <CardDescription className="mt-1">
                        {quote.clientName} - {quote.projectName}
                      </CardDescription>
                    </div>
                    <Badge className={getStatusColor(quote.status)}>{quote.status}</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 md:grid-cols-4">
                    <div>
                      <div className="text-sm text-muted-foreground">Total Amount</div>
                      <div className="text-lg font-semibold">${quote.total.toLocaleString()}</div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">Valid Until</div>
                      <div className="font-medium">{new Date(quote.validUntil).toLocaleDateString()}</div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">Line Items</div>
                      <div className="font-medium">{quote.lineItems.length}</div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">Created</div>
                      <div className="font-medium">{new Date(quote.createdAt).toLocaleDateString()}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
            {quotes.length === 0 && (
              <div className="py-12 text-center text-muted-foreground">
                No quotes yet. Create your first quote to get started.
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      <CreateQuoteDialog open={showCreateDialog} onOpenChange={setShowCreateDialog} onSaved={handleQuoteSaved} />
    </div>
  )
}
