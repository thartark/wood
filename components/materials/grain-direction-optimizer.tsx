"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Plus, Trash2 } from "lucide-react"

interface Panel {
  id: string
  width: number
  length: number
  quantity: number
  label: string
  grainDirection: "horizontal" | "vertical"
  matchGrain: boolean
}

export function GrainDirectionOptimizer() {
  const [panels, setPanels] = useState<Panel[]>([
    { id: "1", width: 12, length: 24, quantity: 2, label: "Door Panel", grainDirection: "vertical", matchGrain: true },
  ])
  const [sheetWidth, setSheetWidth] = useState("48")
  const [sheetLength, setSheetLength] = useState("96")

  const addPanel = () => {
    setPanels([
      ...panels,
      {
        id: Date.now().toString(),
        width: 12,
        length: 24,
        quantity: 1,
        label: `Panel ${panels.length + 1}`,
        grainDirection: "vertical",
        matchGrain: false,
      },
    ])
  }

  const removePanel = (id: string) => {
    setPanels(panels.filter((p) => p.id !== id))
  }

  const updatePanel = (id: string, field: keyof Panel, value: any) => {
    setPanels(panels.map((p) => (p.id === id ? { ...p, [field]: value } : p)))
  }

  const analyzeGrainMatching = () => {
    const matchRequired = panels.filter((p) => p.matchGrain)
    const totalPanels = panels.reduce((sum, p) => sum + p.quantity, 0)

    return {
      matchRequiredCount: matchRequired.length,
      totalPanels,
      suggestion: matchRequired.length > 0 ? "Cut matched pieces from the same sheet" : "No grain matching required",
    }
  }

  const analysis = analyzeGrainMatching()

  return (
    <Card>
      <CardHeader>
        <CardTitle>Grain Direction & Matching</CardTitle>
        <CardDescription>Plan cuts to maintain grain direction and pattern continuity</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="sheet-width">Sheet Width (inches)</Label>
            <Input
              id="sheet-width"
              type="number"
              value={sheetWidth}
              onChange={(e) => setSheetWidth(e.target.value)}
              step="1"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="sheet-length">Sheet Length (inches)</Label>
            <Input
              id="sheet-length"
              type="number"
              value={sheetLength}
              onChange={(e) => setSheetLength(e.target.value)}
              step="1"
            />
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <Label>Panel List</Label>
            <Button onClick={addPanel} size="sm" variant="outline">
              <Plus className="mr-2 h-4 w-4" />
              Add Panel
            </Button>
          </div>

          <div className="space-y-3">
            {panels.map((panel) => (
              <div key={panel.id} className="rounded border bg-background p-3">
                <div className="mb-3 flex items-center justify-between">
                  <Input
                    placeholder="Label"
                    value={panel.label}
                    onChange={(e) => updatePanel(panel.id, "label", e.target.value)}
                    className="w-40"
                  />
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => removePanel(panel.id)}
                    disabled={panels.length === 1}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
                <div className="grid gap-3 md:grid-cols-4">
                  <div className="space-y-1">
                    <Label className="text-xs">Width</Label>
                    <Input
                      type="number"
                      value={panel.width}
                      onChange={(e) => updatePanel(panel.id, "width", Number.parseFloat(e.target.value) || 0)}
                      step="0.125"
                    />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs">Length</Label>
                    <Input
                      type="number"
                      value={panel.length}
                      onChange={(e) => updatePanel(panel.id, "length", Number.parseFloat(e.target.value) || 0)}
                      step="0.125"
                    />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs">Quantity</Label>
                    <Input
                      type="number"
                      value={panel.quantity}
                      onChange={(e) => updatePanel(panel.id, "quantity", Number.parseInt(e.target.value) || 0)}
                      step="1"
                    />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs">Grain</Label>
                    <select
                      value={panel.grainDirection}
                      onChange={(e) => updatePanel(panel.id, "grainDirection", e.target.value)}
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                    >
                      <option value="vertical">Vertical</option>
                      <option value="horizontal">Horizontal</option>
                    </select>
                  </div>
                </div>
                <div className="mt-3 flex items-center space-x-2">
                  <Switch
                    id={`match-${panel.id}`}
                    checked={panel.matchGrain}
                    onCheckedChange={(checked) => updatePanel(panel.id, "matchGrain", checked)}
                  />
                  <Label htmlFor={`match-${panel.id}`} className="text-sm">
                    Requires grain matching with adjacent pieces
                  </Label>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-lg border bg-muted/50 p-4">
          <h3 className="mb-3 font-semibold">Grain Analysis</h3>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Total Panels</span>
              <span className="font-medium">{analysis.totalPanels}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Panels Requiring Grain Match</span>
              <span className="font-medium">{analysis.matchRequiredCount}</span>
            </div>
          </div>

          {analysis.matchRequiredCount > 0 && (
            <div className="mt-4 rounded border border-amber-200 bg-amber-50 p-3 dark:border-amber-900 dark:bg-amber-950">
              <p className="text-sm font-medium">Grain Matching Tips</p>
              <ul className="mt-2 space-y-1 text-xs text-muted-foreground">
                <li>• Cut all matched pieces from the same sheet</li>
                <li>• Keep pieces in order as they're cut</li>
                <li>• Mark grain direction on each piece</li>
                <li>• Book-match by flipping alternate pieces</li>
                <li>• Consider color variation between sheets</li>
              </ul>
            </div>
          )}

          <div className="mt-4 space-y-2 border-t pt-3">
            <h4 className="text-sm font-medium">Grain Direction Summary</h4>
            <div className="space-y-1 text-sm">
              <p>Vertical grain: {panels.filter((p) => p.grainDirection === "vertical").length} panels</p>
              <p>Horizontal grain: {panels.filter((p) => p.grainDirection === "horizontal").length} panels</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
