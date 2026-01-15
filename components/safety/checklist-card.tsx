"use client"

import { useState } from "react"
import type { SafetyChecklist } from "@/lib/safety-storage"
import { saveChecklist } from "@/lib/safety-storage"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { Trash2, Shield, CheckCircle2, Clock } from "lucide-react"
import { Progress } from "@/components/ui/progress"

interface ChecklistCardProps {
  checklist: SafetyChecklist
  onDelete: () => void
  onUpdate: () => void
}

export function ChecklistCard({ checklist, onDelete, onUpdate }: ChecklistCardProps) {
  const [expanded, setExpanded] = useState(!checklist.completedAt)

  const checkedCount = checklist.items.filter((item) => item.checked).length
  const totalCount = checklist.items.length
  const progress = (checkedCount / totalCount) * 100

  const categoryLabels = {
    ppe: "PPE",
    "tool-check": "Tool Check",
    workspace: "Workspace",
    procedure: "Procedure",
    emergency: "Emergency",
  }

  const categoryColors = {
    ppe: "bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300",
    "tool-check": "bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300",
    workspace: "bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-300",
    procedure: "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300",
    emergency: "bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300",
  }

  const handleToggle = (itemId: string) => {
    const updatedChecklist = {
      ...checklist,
      items: checklist.items.map((item) => (item.id === itemId ? { ...item, checked: !item.checked } : item)),
    }
    saveChecklist(updatedChecklist)
    onUpdate()
  }

  const handleComplete = () => {
    const updatedChecklist = {
      ...checklist,
      completedAt: new Date().toISOString(),
    }
    saveChecklist(updatedChecklist)
    onUpdate()
  }

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-lg flex items-center gap-2">
              <Shield className="h-5 w-5" />
              {checklist.name}
            </CardTitle>
            <p className="mt-1 text-sm text-muted-foreground">{checklist.task}</p>
          </div>
          <Button variant="ghost" size="icon" onClick={onDelete}>
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium">
              {checkedCount} / {totalCount} completed
            </span>
            <span className="text-muted-foreground">{Math.round(progress)}%</span>
          </div>
          <Progress value={progress} />
        </div>

        {checklist.completedAt ? (
          <div className="rounded-lg bg-green-50 dark:bg-green-950 p-3 flex items-center gap-2 text-sm text-green-800 dark:text-green-300">
            <CheckCircle2 className="h-4 w-4" />
            <span>Completed {new Date(checklist.completedAt).toLocaleString()}</span>
          </div>
        ) : (
          <div className="rounded-lg bg-blue-50 dark:bg-blue-950 p-3 flex items-center gap-2 text-sm text-blue-800 dark:text-blue-300">
            <Clock className="h-4 w-4" />
            <span>Created {new Date(checklist.createdAt).toLocaleString()}</span>
          </div>
        )}

        {expanded && (
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {Object.entries(
              checklist.items.reduce(
                (acc, item) => {
                  if (!acc[item.category]) acc[item.category] = []
                  acc[item.category].push(item)
                  return acc
                },
                {} as Record<string, typeof checklist.items>,
              ),
            ).map(([category, items]) => (
              <div key={category} className="space-y-2">
                <Badge className={categoryColors[category as keyof typeof categoryColors]}>
                  {categoryLabels[category as keyof typeof categoryLabels]}
                </Badge>
                <div className="space-y-2 pl-2">
                  {items.map((item) => (
                    <div key={item.id} className="flex items-start gap-2">
                      <Checkbox
                        id={item.id}
                        checked={item.checked}
                        onCheckedChange={() => handleToggle(item.id)}
                        disabled={!!checklist.completedAt}
                      />
                      <label
                        htmlFor={item.id}
                        className={`text-sm cursor-pointer ${item.checked ? "line-through text-muted-foreground" : ""}`}
                      >
                        {item.item}
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="flex gap-2">
          <Button variant="outline" className="flex-1 bg-transparent" onClick={() => setExpanded(!expanded)}>
            {expanded ? "Collapse" : "Expand"} Checklist
          </Button>
          {!checklist.completedAt && progress === 100 && (
            <Button onClick={handleComplete} className="flex-1">
              <CheckCircle2 className="mr-2 h-4 w-4" />
              Mark Complete
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
