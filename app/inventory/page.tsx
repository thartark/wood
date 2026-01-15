"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { InventoryList } from "@/components/inventory/inventory-list"
import { AddInventoryDialog } from "@/components/inventory/add-inventory-dialog"
import { InventorySummary } from "@/components/inventory/inventory-summary"

export default function InventoryPage() {
  const [activeTab, setActiveTab] = useState("all")

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Material Inventory</h1>
            <p className="mt-2 text-lg text-muted-foreground">Track and manage your shop materials</p>
          </div>
          <AddInventoryDialog />
        </div>

        <InventorySummary />

        <Tabs value={activeTab} onValueChange={setActiveTab} className="mt-6 space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="all">All Materials</TabsTrigger>
            <TabsTrigger value="lumber">Lumber</TabsTrigger>
            <TabsTrigger value="sheet">Sheet Goods</TabsTrigger>
            <TabsTrigger value="hardware">Hardware</TabsTrigger>
          </TabsList>

          <TabsContent value="all">
            <InventoryList filter="all" />
          </TabsContent>

          <TabsContent value="lumber">
            <InventoryList filter="lumber" />
          </TabsContent>

          <TabsContent value="sheet">
            <InventoryList filter="sheet" />
          </TabsContent>

          <TabsContent value="hardware">
            <InventoryList filter="hardware" />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
