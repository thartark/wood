"use client"

import type React from "react"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { saveChecklist, SAFETY_TEMPLATES, type TaskType, type SafetyChecklist } from "@/lib/safety-storage"

interface CreateChecklistDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSuccess: () => void
}

export function CreateChecklistDialog({ open, onOpenChange, onSuccess }: CreateChecklistDialogProps) {
  const [name, setName] = useState("")
  const [task, setTask] = useState<TaskType>("Table Saw")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const template = SAFETY_TEMPLATES[task]
    const checklist: SafetyChecklist = {
      id: Date.now().toString(),
      name: name || `${task} - ${new Date().toLocaleDateString()}`,
      task,
      items: template.map((item, index) => ({
        id: `${Date.now()}-${index}`,
        category: item.category,
        item: item.item,
        checked: false,
      })),
      createdAt: new Date().toISOString(),
    }

    saveChecklist(checklist)
    onSuccess()
    onOpenChange(false)
    setName("")
    setTask("Table Saw")
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create Safety Checklist</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="task">Task Type *</Label>
            <Select value={task} onValueChange={(v: TaskType) => setTask(v)}>
              <SelectTrigger id="task">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {Object.keys(SAFETY_TEMPLATES).map((t) => (
                  <SelectItem key={t} value={t}>
                    {t}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="name">Checklist Name (Optional)</Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={`${task} - ${new Date().toLocaleDateString()}`}
            />
            <p className="text-xs text-muted-foreground">Leave blank for auto-generated name</p>
          </div>

          <div className="rounded-lg bg-muted p-4">
            <p className="text-sm font-medium">This checklist will include:</p>
            <p className="mt-1 text-sm text-muted-foreground">
              {SAFETY_TEMPLATES[task].length} safety items covering PPE, tool checks, workspace setup, procedures, and
              emergency preparedness
            </p>
          </div>

          <div className="flex justify-end gap-3">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">Create Checklist</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
