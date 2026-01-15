"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { saveTool, type Tool } from "@/lib/tool-storage"

interface EditToolDialogProps {
  tool: Tool
  open: boolean
  onOpenChange: (open: boolean) => void
  onSuccess: () => void
}

export function EditToolDialog({ tool, open, onOpenChange, onSuccess }: EditToolDialogProps) {
  const [formData, setFormData] = useState({
    name: tool.name,
    category: tool.category,
    brand: tool.brand,
    model: tool.model,
    purchaseDate: tool.purchaseDate,
    purchasePrice: tool.purchasePrice.toString(),
    location: tool.location,
    condition: tool.condition,
    lastMaintenance: tool.lastMaintenance || "",
    nextMaintenance: tool.nextMaintenance || "",
    maintenanceNotes: tool.maintenanceNotes,
    serialNumber: tool.serialNumber || "",
    warrantyExpires: tool.warrantyExpires || "",
    notes: tool.notes,
  })

  useEffect(() => {
    setFormData({
      name: tool.name,
      category: tool.category,
      brand: tool.brand,
      model: tool.model,
      purchaseDate: tool.purchaseDate,
      purchasePrice: tool.purchasePrice.toString(),
      location: tool.location,
      condition: tool.condition,
      lastMaintenance: tool.lastMaintenance || "",
      nextMaintenance: tool.nextMaintenance || "",
      maintenanceNotes: tool.maintenanceNotes,
      serialNumber: tool.serialNumber || "",
      warrantyExpires: tool.warrantyExpires || "",
      notes: tool.notes,
    })
  }, [tool])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const updatedTool: Tool = {
      ...tool,
      name: formData.name,
      category: formData.category,
      brand: formData.brand,
      model: formData.model,
      purchaseDate: formData.purchaseDate,
      purchasePrice: Number.parseFloat(formData.purchasePrice) || 0,
      location: formData.location,
      condition: formData.condition,
      lastMaintenance: formData.lastMaintenance || undefined,
      nextMaintenance: formData.nextMaintenance || undefined,
      maintenanceNotes: formData.maintenanceNotes,
      serialNumber: formData.serialNumber || undefined,
      warrantyExpires: formData.warrantyExpires || undefined,
      notes: formData.notes,
    }

    saveTool(updatedTool)
    onSuccess()
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit Tool</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="edit-name">Tool Name *</Label>
              <Input
                id="edit-name"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-category">Category *</Label>
              <Select value={formData.category} onValueChange={(v: any) => setFormData({ ...formData, category: v })}>
                <SelectTrigger id="edit-category">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="power">Power Tool</SelectItem>
                  <SelectItem value="hand">Hand Tool</SelectItem>
                  <SelectItem value="measuring">Measuring</SelectItem>
                  <SelectItem value="clamping">Clamping</SelectItem>
                  <SelectItem value="sharpening">Sharpening</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-condition">Condition *</Label>
              <Select value={formData.condition} onValueChange={(v: any) => setFormData({ ...formData, condition: v })}>
                <SelectTrigger id="edit-condition">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="excellent">Excellent</SelectItem>
                  <SelectItem value="good">Good</SelectItem>
                  <SelectItem value="fair">Fair</SelectItem>
                  <SelectItem value="needs-repair">Needs Repair</SelectItem>
                  <SelectItem value="retired">Retired</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-brand">Brand</Label>
              <Input
                id="edit-brand"
                value={formData.brand}
                onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-model">Model</Label>
              <Input
                id="edit-model"
                value={formData.model}
                onChange={(e) => setFormData({ ...formData, model: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-purchaseDate">Purchase Date</Label>
              <Input
                id="edit-purchaseDate"
                type="date"
                value={formData.purchaseDate}
                onChange={(e) => setFormData({ ...formData, purchaseDate: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-purchasePrice">Purchase Price ($)</Label>
              <Input
                id="edit-purchasePrice"
                type="number"
                step="0.01"
                value={formData.purchasePrice}
                onChange={(e) => setFormData({ ...formData, purchasePrice: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-location">Location *</Label>
              <Input
                id="edit-location"
                required
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-serialNumber">Serial Number</Label>
              <Input
                id="edit-serialNumber"
                value={formData.serialNumber}
                onChange={(e) => setFormData({ ...formData, serialNumber: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-lastMaintenance">Last Maintenance</Label>
              <Input
                id="edit-lastMaintenance"
                type="date"
                value={formData.lastMaintenance}
                onChange={(e) => setFormData({ ...formData, lastMaintenance: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-nextMaintenance">Next Maintenance</Label>
              <Input
                id="edit-nextMaintenance"
                type="date"
                value={formData.nextMaintenance}
                onChange={(e) => setFormData({ ...formData, nextMaintenance: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-warrantyExpires">Warranty Expires</Label>
              <Input
                id="edit-warrantyExpires"
                type="date"
                value={formData.warrantyExpires}
                onChange={(e) => setFormData({ ...formData, warrantyExpires: e.target.value })}
              />
            </div>

            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="edit-maintenanceNotes">Maintenance Notes</Label>
              <Textarea
                id="edit-maintenanceNotes"
                value={formData.maintenanceNotes}
                onChange={(e) => setFormData({ ...formData, maintenanceNotes: e.target.value })}
                rows={2}
              />
            </div>

            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="edit-notes">Notes</Label>
              <Textarea
                id="edit-notes"
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                rows={2}
              />
            </div>
          </div>

          <div className="flex justify-end gap-3">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">Save Changes</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
