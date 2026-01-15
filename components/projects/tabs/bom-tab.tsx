"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Plus, Trash2, DollarSign } from "lucide-react"
import { updateProject, type Project, type BOMItem } from "@/lib/project-storage"

interface BOMTabProps {
  project: Project
  onRefresh: () => void
}

export function BOMTab({ project, onRefresh }: BOMTabProps) {
  const [newItem, setNewItem] = useState<Partial<BOMItem>>({
    material: "",
    quantity: 0,
    unit: "pieces",
    unitCost: 0,
    supplier: "",
    notes: "",
  })

  const addItem = () => {
    if (!newItem.material || !newItem.quantity || !newItem.unitCost) {
      alert("Please fill in material, quantity, and unit cost")
      return
    }

    const item: BOMItem = {
      id: Date.now().toString(),
      material: newItem.material!,
      quantity: newItem.quantity!,
      unit: newItem.unit!,
      unitCost: newItem.unitCost!,
      supplier: newItem.supplier || "",
      notes: newItem.notes || "",
    }

    updateProject(project.id, {
      bom: [...project.bom, item],
    })

    setNewItem({
      material: "",
      quantity: 0,
      unit: "pieces",
      unitCost: 0,
      supplier: "",
      notes: "",
    })

    onRefresh()
  }

  const removeItem = (itemId: string) => {
    updateProject(project.id, {
      bom: project.bom.filter((item) => item.id !== itemId),
    })
    onRefresh()
  }

  const totalCost = project.bom.reduce((sum, item) => sum + item.quantity * item.unitCost, 0)

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Add Material</CardTitle>
          <CardDescription>Add items to the bill of materials</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label>Material</Label>
              <Input
                value={newItem.material}
                onChange={(e) => setNewItem({ ...newItem, material: e.target.value })}
                placeholder="e.g., Oak Hardwood"
              />
            </div>
            <div className="space-y-2">
              <Label>Supplier</Label>
              <Input
                value={newItem.supplier}
                onChange={(e) => setNewItem({ ...newItem, supplier: e.target.value })}
                placeholder="Optional"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-2">
              <Label>Quantity</Label>
              <Input
                type="number"
                value={newItem.quantity}
                onChange={(e) => setNewItem({ ...newItem, quantity: Number.parseFloat(e.target.value) })}
                step="0.1"
              />
            </div>
            <div className="space-y-2">
              <Label>Unit</Label>
              <Input
                value={newItem.unit}
                onChange={(e) => setNewItem({ ...newItem, unit: e.target.value })}
                placeholder="pieces, bf, etc."
              />
            </div>
            <div className="space-y-2">
              <Label>Unit Cost ($)</Label>
              <Input
                type="number"
                value={newItem.unitCost}
                onChange={(e) => setNewItem({ ...newItem, unitCost: Number.parseFloat(e.target.value) })}
                step="0.01"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Notes</Label>
            <Input
              value={newItem.notes}
              onChange={(e) => setNewItem({ ...newItem, notes: e.target.value })}
              placeholder="Optional notes"
            />
          </div>

          <Button onClick={addItem} className="gap-2">
            <Plus className="h-4 w-4" />
            Add to BOM
          </Button>
        </CardContent>
      </Card>

      {project.bom.length > 0 && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Bill of Materials</CardTitle>
              <div className="flex items-center gap-2 text-lg font-semibold text-primary">
                <DollarSign className="h-5 w-5" />
                {totalCost.toFixed(2)}
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {project.bom.map((item) => (
                <div key={item.id} className="flex items-start justify-between rounded-lg border border-border p-3">
                  <div className="flex-1 space-y-1">
                    <p className="font-medium text-foreground">{item.material}</p>
                    <p className="text-sm text-muted-foreground">
                      {item.quantity} {item.unit} × ${item.unitCost.toFixed(2)} = $
                      {(item.quantity * item.unitCost).toFixed(2)}
                    </p>
                    {item.supplier && <p className="text-xs text-muted-foreground">Supplier: {item.supplier}</p>}
                    {item.notes && <p className="text-xs text-muted-foreground">Notes: {item.notes}</p>}
                  </div>
                  <Button variant="ghost" size="icon" onClick={() => removeItem(item.id)}>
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
