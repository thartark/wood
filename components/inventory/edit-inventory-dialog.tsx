"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { updateInventoryItem, type InventoryItem } from "@/lib/inventory-storage"

interface EditInventoryDialogProps {
  item: InventoryItem
  onClose: () => void
}

export function EditInventoryDialog({ item, onClose }: EditInventoryDialogProps) {
  const [quantity, setQuantity] = useState(item.quantity.toString())
  const [location, setLocation] = useState(item.location)
  const [cost, setCost] = useState(item.costPerUnit.toString())
  const [notes, setNotes] = useState(item.notes || "")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    updateInventoryItem(item.id, {
      quantity: Number.parseInt(quantity) || 0,
      location,
      costPerUnit: Number.parseFloat(cost) || 0,
      notes: notes || undefined,
    })
    onClose()
  }

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit Inventory Item</DialogTitle>
          <DialogDescription>Update quantity, location, or cost information</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="edit-quantity">Quantity</Label>
              <Input
                id="edit-quantity"
                type="number"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-cost">Cost Per Unit</Label>
              <Input
                id="edit-cost"
                type="number"
                step="0.01"
                value={cost}
                onChange={(e) => setCost(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="edit-location">Location</Label>
            <Input id="edit-location" value={location} onChange={(e) => setLocation(e.target.value)} required />
          </div>

          <div className="space-y-2">
            <Label htmlFor="edit-notes">Notes</Label>
            <Textarea id="edit-notes" value={notes} onChange={(e) => setNotes(e.target.value)} />
          </div>

          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit">Save Changes</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
