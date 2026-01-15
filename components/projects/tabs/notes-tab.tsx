"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Save } from "lucide-react"
import { updateProject, type Project } from "@/lib/project-storage"

interface NotesTabProps {
  project: Project
  onRefresh: () => void
}

export function NotesTab({ project, onRefresh }: NotesTabProps) {
  const [notes, setNotes] = useState(project.notes)

  useEffect(() => {
    setNotes(project.notes)
  }, [project.notes])

  const handleSave = () => {
    updateProject(project.id, { notes })
    onRefresh()
    alert("Notes saved!")
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Project Notes</CardTitle>
        <CardDescription>Keep track of important information, measurements, and observations</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Add your project notes here..."
          rows={15}
          className="font-mono text-sm"
        />
        <Button onClick={handleSave} className="gap-2">
          <Save className="h-4 w-4" />
          Save Notes
        </Button>
      </CardContent>
    </Card>
  )
}
