"use client"

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import type { ProjectTemplate } from "@/lib/project-templates"
import { createProjectFromTemplate } from "@/lib/project-storage"
import { useRouter } from "next/navigation"

interface TemplateDetailDialogProps {
  template: ProjectTemplate
  onClose: () => void
}

export function TemplateDetailDialog({ template, onClose }: TemplateDetailDialogProps) {
  const router = useRouter()

  const handleCreateProject = () => {
    const project = createProjectFromTemplate(template)
    onClose()
    router.push(`/projects/${project.id}`)
  }

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="max-h-[90vh] max-w-4xl overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{template.name}</DialogTitle>
          <DialogDescription>{template.description}</DialogDescription>
          <div className="flex gap-2 pt-2">
            <Badge variant="secondary">{template.skillLevel}</Badge>
            <Badge variant="outline">{template.estimatedTime}</Badge>
          </div>
        </DialogHeader>

        <Tabs defaultValue="cutlist" className="mt-4">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="cutlist">Cut List</TabsTrigger>
            <TabsTrigger value="hardware">Hardware</TabsTrigger>
            <TabsTrigger value="steps">Build Steps</TabsTrigger>
          </TabsList>

          <TabsContent value="cutlist" className="space-y-4">
            <div className="space-y-2">
              {template.cutList.map((item, index) => (
                <div key={index} className="rounded border bg-muted/50 p-3">
                  <div className="flex items-center justify-between">
                    <span className="font-medium">{item.label}</span>
                    <Badge variant="outline">Qty: {item.quantity}</Badge>
                  </div>
                  <div className="mt-2 grid grid-cols-2 gap-x-4 text-sm text-muted-foreground md:grid-cols-4">
                    <div>L: {item.length}"</div>
                    <div>W: {item.width}"</div>
                    <div>T: {item.thickness}"</div>
                    <div>{item.material}</div>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="hardware" className="space-y-4">
            <div className="space-y-2">
              {template.hardware.map((item, index) => (
                <div key={index} className="rounded border bg-muted/50 p-3">
                  <div className="flex items-center justify-between">
                    <span className="font-medium">{item.item}</span>
                    <Badge variant="outline">Qty: {item.quantity}</Badge>
                  </div>
                  {item.notes && <p className="mt-2 text-sm text-muted-foreground">{item.notes}</p>}
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="steps" className="space-y-4">
            <div className="space-y-2">
              {template.steps.map((step, index) => (
                <div key={index} className="flex gap-3 rounded border bg-muted/50 p-3">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
                    {index + 1}
                  </div>
                  <p className="text-sm">{step}</p>
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        <div className="mt-6 flex justify-end gap-2">
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
          <Button onClick={handleCreateProject}>Create Project from Template</Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
