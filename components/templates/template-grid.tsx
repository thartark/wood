"use client"

import { projectTemplates, getTemplatesByCategory, type ProjectTemplate } from "@/lib/project-templates"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Clock } from "lucide-react"
import { useState } from "react"
import { TemplateDetailDialog } from "./template-detail-dialog"

interface TemplateGridProps {
  category: ProjectTemplate["category"] | "all"
}

export function TemplateGrid({ category }: TemplateGridProps) {
  const [selectedTemplate, setSelectedTemplate] = useState<ProjectTemplate | null>(null)

  const templates = category === "all" ? projectTemplates : getTemplatesByCategory(category)

  const getSkillColor = (level: string) => {
    switch (level) {
      case "beginner":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
      case "intermediate":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
      case "advanced":
        return "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200"
      default:
        return ""
    }
  }

  return (
    <>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {templates.map((template) => (
          <Card key={template.id} className="flex flex-col">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-xl">{template.name}</CardTitle>
                  <CardDescription className="mt-2">{template.description}</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="flex-1">
              <div className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  <Badge className={getSkillColor(template.skillLevel)} variant="secondary">
                    {template.skillLevel}
                  </Badge>
                  <Badge variant="outline" className="gap-1">
                    <Clock className="h-3 w-3" />
                    {template.estimatedTime}
                  </Badge>
                </div>

                <div className="space-y-2 border-t pt-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Cut List Items</span>
                    <span className="font-semibold">{template.cutList.length}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Hardware Items</span>
                    <span className="font-semibold">{template.hardware.length}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Build Steps</span>
                    <span className="font-semibold">{template.steps.length}</span>
                  </div>
                </div>

                <Button className="w-full" onClick={() => setSelectedTemplate(template)}>
                  View Details
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {selectedTemplate && (
        <TemplateDetailDialog template={selectedTemplate} onClose={() => setSelectedTemplate(null)} />
      )}
    </>
  )
}
