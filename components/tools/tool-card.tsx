"use client"

import type { Tool } from "@/lib/tool-storage"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Edit, Trash2, Wrench, MapPin, DollarSign, Calendar } from "lucide-react"

interface ToolCardProps {
  tool: Tool
  onEdit: () => void
  onDelete: () => void
  showMaintenanceAlert?: boolean
}

export function ToolCard({ tool, onEdit, onDelete, showMaintenanceAlert }: ToolCardProps) {
  const conditionColors = {
    excellent: "bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-300",
    good: "bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300",
    fair: "bg-yellow-100 text-yellow-800 dark:bg-yellow-950 dark:text-yellow-300",
    "needs-repair": "bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300",
    retired: "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300",
  }

  const getDaysUntilMaintenance = () => {
    if (!tool.nextMaintenance) return null
    const today = new Date()
    const nextDate = new Date(tool.nextMaintenance)
    const days = Math.floor((nextDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))
    return days
  }

  const daysUntil = getDaysUntilMaintenance()

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-lg">{tool.name}</CardTitle>
            <p className="mt-1 text-sm text-muted-foreground">
              {tool.brand} {tool.model && `• ${tool.model}`}
            </p>
          </div>
          <div className="flex gap-1">
            <Button variant="ghost" size="icon" onClick={onEdit}>
              <Edit className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" onClick={onDelete}>
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="capitalize">
            {tool.category}
          </Badge>
          <Badge className={conditionColors[tool.condition]}>{tool.condition}</Badge>
        </div>

        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <MapPin className="h-3.5 w-3.5" />
            <span>{tool.location}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <DollarSign className="h-3.5 w-3.5" />
            <span>${tool.purchasePrice.toLocaleString()}</span>
          </div>
          {daysUntil !== null && (
            <div className="flex items-center gap-2">
              <Wrench className="h-3.5 w-3.5" />
              <span className={daysUntil <= 7 ? "text-red-600 font-medium" : ""}>Maintenance in {daysUntil} days</span>
            </div>
          )}
          {tool.lastMaintenance && (
            <div className="flex items-center gap-2 text-muted-foreground">
              <Calendar className="h-3.5 w-3.5" />
              <span>Last: {new Date(tool.lastMaintenance).toLocaleDateString()}</span>
            </div>
          )}
        </div>

        {tool.notes && <p className="text-xs text-muted-foreground line-clamp-2">{tool.notes}</p>}
      </CardContent>
    </Card>
  )
}
