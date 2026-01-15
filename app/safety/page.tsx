"use client"

import { Navigation } from "@/components/navigation"
import { SafetyChecklistManager } from "@/components/safety/safety-checklist-manager"

export default function SafetyPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">Safety Checklist Generator</h1>
          <p className="mt-2 text-lg text-muted-foreground">
            Create task-specific safety checklists to ensure safe workshop practices
          </p>
        </div>

        <SafetyChecklistManager />
      </main>
    </div>
  )
}
