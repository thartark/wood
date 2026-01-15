"use client"

import { useState, useEffect } from "react"
import { getChecklists, deleteChecklist, type SafetyChecklist } from "@/lib/safety-storage"
import { Button } from "@/components/ui/button"
import { Plus, Shield } from "lucide-react"
import { CreateChecklistDialog } from "./create-checklist-dialog"
import { ChecklistCard } from "./checklist-card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export function SafetyChecklistManager() {
  const [checklists, setChecklists] = useState<SafetyChecklist[]>([])
  const [createOpen, setCreateOpen] = useState(false)

  const loadChecklists = () => {
    setChecklists(getChecklists())
  }

  useEffect(() => {
    loadChecklists()
  }, [])

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this checklist?")) {
      deleteChecklist(id)
      loadChecklists()
    }
  }

  const activeChecklists = checklists.filter((c) => !c.completedAt)
  const completedChecklists = checklists.filter((c) => c.completedAt)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="text-sm">
          <span className="font-semibold">{activeChecklists.length}</span> active checklists
        </div>
        <Button onClick={() => setCreateOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          New Checklist
        </Button>
      </div>

      <Tabs defaultValue="active" className="space-y-6">
        <TabsList>
          <TabsTrigger value="active">Active ({activeChecklists.length})</TabsTrigger>
          <TabsTrigger value="completed">Completed ({completedChecklists.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="active" className="space-y-4">
          {activeChecklists.length === 0 ? (
            <div className="rounded-lg border-2 border-dashed p-12 text-center">
              <Shield className="mx-auto h-12 w-12 text-muted-foreground" />
              <h3 className="mt-4 text-lg font-semibold">No active checklists</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Create a safety checklist before starting your next task
              </p>
              <Button className="mt-4" onClick={() => setCreateOpen(true)}>
                <Plus className="mr-2 h-4 w-4" />
                Create First Checklist
              </Button>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {activeChecklists.map((checklist) => (
                <ChecklistCard
                  key={checklist.id}
                  checklist={checklist}
                  onDelete={() => handleDelete(checklist.id)}
                  onUpdate={loadChecklists}
                />
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="completed" className="space-y-4">
          {completedChecklists.length === 0 ? (
            <div className="rounded-lg border-2 border-dashed p-12 text-center">
              <Shield className="mx-auto h-12 w-12 text-muted-foreground" />
              <h3 className="mt-4 text-lg font-semibold">No completed checklists</h3>
              <p className="mt-2 text-sm text-muted-foreground">Completed checklists will appear here</p>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {completedChecklists.map((checklist) => (
                <ChecklistCard
                  key={checklist.id}
                  checklist={checklist}
                  onDelete={() => handleDelete(checklist.id)}
                  onUpdate={loadChecklists}
                />
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>

      <CreateChecklistDialog open={createOpen} onOpenChange={setCreateOpen} onSuccess={loadChecklists} />
    </div>
  )
}
