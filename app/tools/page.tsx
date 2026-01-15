"use client"

import { Navigation } from "@/components/navigation"
import { ToolInventory } from "@/components/tools/tool-inventory"

export default function ToolsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">Tool Inventory</h1>
          <p className="mt-2 text-lg text-muted-foreground">
            Track your tools, schedule maintenance, and monitor equipment condition
          </p>
        </div>

        <ToolInventory />
      </main>
    </div>
  )
}
