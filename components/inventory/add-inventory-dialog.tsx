"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Plus } from "lucide-react"
import { addInventoryItem } from "@/lib/inventory-storage"

export function AddInventoryDialog() {
  const [open, setOpen] = useState(false)
  const [type, setType] = useState<"lumber" | "sheet" | "hardware">("lumber")
  const [species, setSpecies] = useState("")
  const [thickness, setThickness] = useState("")
  const [width, setWidth] = useState("")
  const [length, setLength] = useState("")
  const [quantity, setQuantity] = useState("1")
  const [location, setLocation] = useState("")
  const [cost, setCost] = useState("")
  const [notes, setNotes] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    addInventoryItem({
      type,
      species: species || undefined,
      thickness: thickness || undefined,
      width: width || undefined,
      length: Number.parseFloat(length) || 0,
      quantity: Number.parseInt(quantity) || 0,
      location,
      costPerUnit: Number.parseFloat(cost) || 0,
      notes: notes || undefined,
      allocated: false,
    })
    setOpen(false)
    resetForm()
    window.location.reload()
  }

  const resetForm = () => {
    setSpecies("")
    setThickness("")
    setWidth("")
    setLength("")
    setQuantity("1")
    setLocation("")
    setCost("")
    setNotes("")
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Add Material
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Add Material to Inventory</DialogTitle>
          <DialogDescription>Add lumber, sheet goods, or hardware to your shop inventory</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="type">Material Type</Label>
            <Select value={type} onValueChange={(value: any) => setType(value)}>
              <SelectTrigger id="type">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="lumber">Dimensional Lumber</SelectItem>
                <SelectItem value="sheet">Sheet Goods</SelectItem>
                <SelectItem value="hardware">Hardware</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {(type === "lumber" || type === "sheet") && (
            <div className="space-y-2">
              <Label htmlFor="species">Species/Material</Label>
              <Input
                id="species"
                value={species}
                onChange={(e) => setSpecies(e.target.value)}
                placeholder="Oak, Maple, Plywood, MDF..."
              />
            </div>
          )}

          {type === "lumber" && (
            <>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="thickness">Thickness</Label>
                  <Input
                    id="thickness"
                    value={thickness}
                    onChange={(e) => setThickness(e.target.value)}
                    placeholder="4/4, 5/4, 8/4..."
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="width">Width (inches)</Label>
                  <Input
                    id="width"
                    value={width}
                    onChange={(e) => setWidth(e.target.value)}
                    placeholder="6, 8, 10..."
                  />
                </div>
              </div>
            </>
          )}

          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="length">Length (inches)</Label>
              <Input id="length" type="number" value={length} onChange={(e) => setLength(e.target.value)} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="quantity">Quantity</Label>
              <Input
                id="quantity"
                type="number"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="location">Location</Label>
              <Input
                id="location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Rack A, Shelf 2..."
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="cost">Cost Per Unit</Label>
              <Input
                id="cost"
                type="number"
                step="0.01"
                value={cost}
                onChange={(e) => setCost(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">Notes (optional)</Label>
            <Textarea
              id="notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Special characteristics, figured grain, defects..."
            />
          </div>

          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">Add to Inventory</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
