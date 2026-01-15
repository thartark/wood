"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Calculator, Plus, Trash2 } from "lucide-react"

type MaterialItem = {
  id: string
  name: string
  quantity: number
  unitCost: number
}

export function MaterialEstimator() {
  const [projectName, setProjectName] = useState("")
  const [wastePercentage, setWastePercentage] = useState("10")
  const [materials, setMaterials] = useState<MaterialItem[]>([{ id: "1", name: "Lumber", quantity: 0, unitCost: 0 }])
  const [calculated, setCalculated] = useState(false)

  const addMaterial = () => {
    const newId = (materials.length + 1).toString()
    setMaterials([...materials, { id: newId, name: "", quantity: 0, unitCost: 0 }])
  }

  const removeMaterial = (id: string) => {
    setMaterials(materials.filter((material) => material.id !== id))
  }

  const updateMaterial = (id: string, field: keyof MaterialItem, value: string | number) => {
    setMaterials(materials.map((material) => (material.id === id ? { ...material, [field]: value } : material)))
  }

  const calculate = () => {
    const waste = Number.parseFloat(wastePercentage)
    if (isNaN(waste) || waste < 0 || waste > 100) {
      alert("Please enter a valid waste percentage (0-100)")
      return
    }

    const hasValidMaterial = materials.some((m) => m.quantity > 0 && m.unitCost > 0)
    if (!hasValidMaterial) {
      alert("Please add at least one material with quantity and cost")
      return
    }

    setCalculated(true)
  }

  const reset = () => {
    setProjectName("")
    setWastePercentage("10")
    setMaterials([{ id: "1", name: "Lumber", quantity: 0, unitCost: 0 }])
    setCalculated(false)
  }

  const wasteMultiplier = 1 + Number.parseFloat(wastePercentage) / 100
  const subtotal = materials.reduce((sum, m) => sum + m.quantity * m.unitCost, 0)
  const wasteAmount = subtotal * (Number.parseFloat(wastePercentage) / 100)
  const totalWithWaste = subtotal * wasteMultiplier

  return (
    <Card>
      <CardHeader>
        <CardTitle>Material Estimator</CardTitle>
        <CardDescription>Estimate material quantities and costs with waste factor</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="project-name">Project Name (optional)</Label>
            <Input
              id="project-name"
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
              placeholder="e.g., Dining Table"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="waste-percentage">Waste Percentage (%)</Label>
            <Input
              id="waste-percentage"
              type="number"
              value={wastePercentage}
              onChange={(e) => setWastePercentage(e.target.value)}
              placeholder="10"
              step="1"
              min="0"
              max="100"
            />
            <p className="text-sm text-muted-foreground">Account for mistakes, defects, and optimization losses</p>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label>Materials</Label>
              <Button onClick={addMaterial} size="sm" variant="outline" className="gap-2 bg-transparent">
                <Plus className="h-4 w-4" />
                Add Material
              </Button>
            </div>

            <div className="space-y-2">
              {materials.map((material) => (
                <div key={material.id} className="flex gap-2">
                  <Input
                    type="text"
                    placeholder="Name"
                    value={material.name}
                    onChange={(e) => updateMaterial(material.id, "name", e.target.value)}
                    className="flex-1"
                  />
                  <Input
                    type="number"
                    placeholder="Qty"
                    value={material.quantity || ""}
                    onChange={(e) => updateMaterial(material.id, "quantity", Number.parseFloat(e.target.value))}
                    step="0.1"
                    className="w-24"
                  />
                  <Input
                    type="number"
                    placeholder="$/unit"
                    value={material.unitCost || ""}
                    onChange={(e) => updateMaterial(material.id, "unitCost", Number.parseFloat(e.target.value))}
                    step="0.01"
                    className="w-28"
                  />
                  <Button
                    onClick={() => removeMaterial(material.id)}
                    size="icon"
                    variant="ghost"
                    disabled={materials.length === 1}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          </div>

          <div className="flex gap-3">
            <Button onClick={calculate} className="gap-2">
              <Calculator className="h-4 w-4" />
              Calculate Estimate
            </Button>
            <Button onClick={reset} variant="outline">
              Reset
            </Button>
          </div>
        </div>

        {calculated && (
          <div className="space-y-4">
            <div className="rounded-lg border border-border bg-muted/50 p-6">
              <h3 className="mb-4 font-semibold text-foreground">{projectName || "Material Estimate"}</h3>

              <div className="space-y-3">
                {materials
                  .filter((m) => m.quantity > 0 && m.unitCost > 0)
                  .map((material) => (
                    <div key={material.id} className="flex items-center justify-between text-sm">
                      <span className="text-foreground">
                        {material.name || "Material"} ({material.quantity} units × ${material.unitCost.toFixed(2)})
                      </span>
                      <span className="font-semibold text-foreground">
                        ${(material.quantity * material.unitCost).toFixed(2)}
                      </span>
                    </div>
                  ))}

                <div className="border-t border-border pt-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span className="font-semibold text-foreground">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Waste ({wastePercentage}%)</span>
                    <span className="font-semibold text-destructive">+${wasteAmount.toFixed(2)}</span>
                  </div>
                </div>

                <div className="border-t border-border pt-3">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-foreground">Total Estimate</span>
                    <span className="text-2xl font-bold text-primary">${totalWithWaste.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-lg bg-muted/30 p-4">
              <p className="text-sm leading-relaxed text-muted-foreground">
                This estimate includes a {wastePercentage}% waste factor to account for cutting mistakes, material
                defects, and optimization losses. Always purchase extra material for complex projects.
              </p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
