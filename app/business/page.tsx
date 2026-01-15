import { Navigation } from "@/components/navigation"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ClientManager } from "@/components/business/client-manager"
import { QuoteManager } from "@/components/business/quote-manager"
import { InvoiceManager } from "@/components/business/invoice-manager"

export default function BusinessPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">Business Management</h1>
          <p className="mt-2 text-muted-foreground">
            Manage clients, quotes, and invoices for your woodworking business
          </p>
        </div>

        <Tabs defaultValue="clients" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 lg:w-auto">
            <TabsTrigger value="clients">Clients</TabsTrigger>
            <TabsTrigger value="quotes">Quotes</TabsTrigger>
            <TabsTrigger value="invoices">Invoices</TabsTrigger>
          </TabsList>

          <TabsContent value="clients">
            <ClientManager />
          </TabsContent>

          <TabsContent value="quotes">
            <QuoteManager />
          </TabsContent>

          <TabsContent value="invoices">
            <InvoiceManager />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
