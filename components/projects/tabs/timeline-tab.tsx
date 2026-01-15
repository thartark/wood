"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Plus, Trash2, Clock } from "lucide-react"
import { updateProject, type Project, type TimelineEntry } from "@/lib/project-storage"

interface TimelineTabProps {
  project: Project
  onRefresh: () => void
}

export function TimelineTab({ project, onRefresh }: TimelineTabProps) {
  const [newEntry, setNewEntry] = useState<Partial<TimelineEntry>>({
    date: new Date().toISOString().split("T")[0],
    description: "",
    hoursSpent: 0,
  })

  const addEntry = () => {
    if (!newEntry.date || !newEntry.description || !newEntry.hoursSpent) {
      alert("Please fill in all fields")
      return
    }

    const entry: TimelineEntry = {
      id: Date.now().toString(),
      date: newEntry.date!,
      description: newEntry.description!,
      hoursSpent: newEntry.hoursSpent!,
    }

    updateProject(project.id, {
      timeline: [...project.timeline, entry],
    })

    setNewEntry({
      date: new Date().toISOString().split("T")[0],
      description: "",
      hoursSpent: 0,
    })

    onRefresh()
  }

  const removeEntry = (entryId: string) => {
    updateProject(project.id, {
      timeline: project.timeline.filter((entry) => entry.id !== entryId),
    })
    onRefresh()
  }

  const totalHours = project.timeline.reduce((sum, entry) => sum + entry.hoursSpent, 0)
  const sortedTimeline = [...project.timeline].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Add Timeline Entry</CardTitle>
          <CardDescription>Track work sessions and progress</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label>Date</Label>
              <Input
                type="date"
                value={newEntry.date}
                onChange={(e) => setNewEntry({ ...newEntry, date: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>Hours Spent</Label>
              <Input
                type="number"
                value={newEntry.hoursSpent}
                onChange={(e) => setNewEntry({ ...newEntry, hoursSpent: Number.parseFloat(e.target.value) })}
                step="0.5"
                min="0"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Description</Label>
            <Textarea
              value={newEntry.description}
              onChange={(e) => setNewEntry({ ...newEntry, description: e.target.value })}
              placeholder="What did you work on?"
              rows={3}
            />
          </div>

          <Button onClick={addEntry} className="gap-2">
            <Plus className="h-4 w-4" />
            Add Entry
          </Button>
        </CardContent>
      </Card>

      {sortedTimeline.length > 0 && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Work History</CardTitle>
              <div className="flex items-center gap-2 text-lg font-semibold text-primary">
                <Clock className="h-5 w-5" />
                {totalHours}h
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {sortedTimeline.map((entry) => (
                <div key={entry.id} className="flex items-start justify-between rounded-lg border border-border p-4">
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center gap-2">
                      <p className="font-medium text-foreground">{entry.description}</p>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                      <span>{new Date(entry.date).toLocaleDateString()}</span>
                      <span>•</span>
                      <span>{entry.hoursSpent}h</span>
                    </div>
                  </div>
                  <Button variant="ghost" size="icon" onClick={() => removeEntry(entry.id)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
