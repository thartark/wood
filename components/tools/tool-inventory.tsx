"use client"

import { useState, useEffect } from "react"
import { getTools, getToolsDueMaintenance, deleteTool, type Tool } from "@/lib/tool-storage"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Plus, Search, Wrench, AlertTriangle } from "lucide-react"
import { AddToolDialog } from "./add-tool-dialog"
import { EditToolDialog } from "./edit-tool-dialog"
import { ToolCard } from "./tool-card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export function ToolInventory() {
  const [tools, setTools] = useState<Tool[]>([])
  const [dueMaintenance, setDueMaintenance] = useState<Tool[]>([])
  const [search, setSearch] = useState("")
  const [addOpen, setAddOpen] = useState(false)
  const [editTool, setEditTool] = useState<Tool | null>(null)

  const loadTools = () => {
    setTools(getTools())
    setDueMaintenance(getToolsDueMaintenance())
  }

  useEffect(() => {
    loadTools()
  }, [])

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this tool?")) {
      deleteTool(id)
      loadTools()
    }
  }

  const filteredTools = tools.filter(
    (tool) =>
      tool.name.toLowerCase().includes(search.toLowerCase()) ||
      tool.brand.toLowerCase().includes(search.toLowerCase()) ||
      tool.category.toLowerCase().includes(search.toLowerCase()),
  )

  const toolsByCategory = {
    power: filteredTools.filter((t) => t.category === "power"),
    hand: filteredTools.filter((t) => t.category === "hand"),
    measuring: filteredTools.filter((t) => t.category === "measuring"),
    clamping: filteredTools.filter((t) => t.category === "clamping"),
    sharpening: filteredTools.filter((t) => t.category === "sharpening"),
    other: filteredTools.filter((t) => t.category === "other"),
  }

  const totalValue = tools.reduce((sum, tool) => sum + tool.purchasePrice, 0)

  return (
    <div className="space-y-6">
      {dueMaintenance.length > 0 && (
        <Alert className="border-amber-500 bg-amber-50 dark:bg-amber-950">
          <AlertTriangle className="h-4 w-4 text-amber-600" />
          <AlertDescription className="text-amber-900 dark:text-amber-100">
            <strong>
              {dueMaintenance.length} tool{dueMaintenance.length > 1 ? "s" : ""}
            </strong>{" "}
            need maintenance within 30 days
          </AlertDescription>
        </Alert>
      )}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search tools..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>

        <div className="flex items-center gap-4">
          <div className="text-sm">
            <span className="font-semibold">{tools.length}</span> tools
            <span className="mx-2 text-muted-foreground">•</span>
            <span className="font-semibold">${totalValue.toLocaleString()}</span> value
          </div>
          <Button onClick={() => setAddOpen(true)}>
            <Plus className="mr-2 h-4 w-4" />
            Add Tool
          </Button>
        </div>
      </div>

      <Tabs defaultValue="all" className="space-y-6">
        <TabsList>
          <TabsTrigger value="all">All Tools ({filteredTools.length})</TabsTrigger>
          <TabsTrigger value="maintenance">
            <Wrench className="mr-2 h-4 w-4" />
            Maintenance ({dueMaintenance.length})
          </TabsTrigger>
          <TabsTrigger value="power">Power ({toolsByCategory.power.length})</TabsTrigger>
          <TabsTrigger value="hand">Hand ({toolsByCategory.hand.length})</TabsTrigger>
          <TabsTrigger value="measuring">Measuring ({toolsByCategory.measuring.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          {filteredTools.length === 0 ? (
            <div className="rounded-lg border-2 border-dashed p-12 text-center">
              <Wrench className="mx-auto h-12 w-12 text-muted-foreground" />
              <h3 className="mt-4 text-lg font-semibold">No tools found</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                {search ? "Try a different search term" : "Get started by adding your first tool"}
              </p>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredTools.map((tool) => (
                <ToolCard
                  key={tool.id}
                  tool={tool}
                  onEdit={() => setEditTool(tool)}
                  onDelete={() => handleDelete(tool.id)}
                />
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="maintenance" className="space-y-4">
          {dueMaintenance.length === 0 ? (
            <div className="rounded-lg border-2 border-dashed p-12 text-center">
              <Wrench className="mx-auto h-12 w-12 text-muted-foreground" />
              <h3 className="mt-4 text-lg font-semibold">All caught up!</h3>
              <p className="mt-2 text-sm text-muted-foreground">No tools need maintenance in the next 30 days</p>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {dueMaintenance.map((tool) => (
                <ToolCard
                  key={tool.id}
                  tool={tool}
                  onEdit={() => setEditTool(tool)}
                  onDelete={() => handleDelete(tool.id)}
                  showMaintenanceAlert
                />
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="power" className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {toolsByCategory.power.map((tool) => (
              <ToolCard
                key={tool.id}
                tool={tool}
                onEdit={() => setEditTool(tool)}
                onDelete={() => handleDelete(tool.id)}
              />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="hand" className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {toolsByCategory.hand.map((tool) => (
              <ToolCard
                key={tool.id}
                tool={tool}
                onEdit={() => setEditTool(tool)}
                onDelete={() => handleDelete(tool.id)}
              />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="measuring" className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {toolsByCategory.measuring.map((tool) => (
              <ToolCard
                key={tool.id}
                tool={tool}
                onEdit={() => setEditTool(tool)}
                onDelete={() => handleDelete(tool.id)}
              />
            ))}
          </div>
        </TabsContent>
      </Tabs>

      <AddToolDialog open={addOpen} onOpenChange={setAddOpen} onSuccess={loadTools} />
      {editTool && (
        <EditToolDialog
          tool={editTool}
          open={!!editTool}
          onOpenChange={(open) => !open && setEditTool(null)}
          onSuccess={loadTools}
        />
      )}
    </div>
  )
}
