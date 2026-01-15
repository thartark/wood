"use client"

import { useEffect, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Trash2, Edit } from "lucide-react"
import { getInventory, deleteInventoryItem, type InventoryItem } from "@/lib/inventory-storage"
import { EditInventoryDialog } from "./edit-inventory-dialog"

interface InventoryListProps {
  filter: "all" | "lumber" | "sheet" | "hardware"
}

export function InventoryList({ filter }: InventoryListProps) {
  const [inventory, setInventory] = useState<InventoryItem[]>([])
  const [editingItem, setEditingItem] = useState<InventoryItem | null>(null)

  useEffect(() => {
    loadInventory()
  }, [filter])

  const loadInventory = () => {
    const items = getInventory()
    const filtered = filter === "all" ? items : items.filter((item) => item.type === filter)
    setInventory(filtered)
  }

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this item?")) {
      deleteInventoryItem(id)
      loadInventory()
    }
  }

  const handleEdit = (item: InventoryItem) => {
    setEditingItem(item)
  }

  const handleEditComplete = () => {
    setEditingItem(null)
    loadInventory()
  }

  if (inventory.length === 0) {
    return (
      <Card>
        <CardContent className="py-12 text-center">
          <p className="text-muted-foreground">No materials in inventory</p>
          <p className="mt-2 text-sm text-muted-foreground">Add your first item to get started</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <>
      <div className="space-y-3">
        {inventory.map((item) => (
          <Card key={item.id}>
            <CardContent className="flex items-center justify-between p-4">
              <div className="flex-1">
                <div className="flex items-center gap-3">
                  <h3 className="font-semibold">
                    {item.type === "lumber" && item.species
                      ? `${item.species} ${item.thickness || ""} × ${item.width || ""} × ${item.length}"`
                      : item.type === "sheet"
                        ? `${item.species || "Plywood"} Sheet ${item.length}" × ${item.width || 48}"`
                        : `Hardware - ${item.notes || "Item"}`}
                  </h3>
                  {item.allocated && (
                    <Badge variant="secondary" className="text-xs">
                      Allocated
                    </Badge>
                  )}
                  {item.quantity <= 2 && !item.allocated && (
                    <Badge variant="destructive" className="text-xs">
                      Low Stock
                    </Badge>
                  )}
                </div>
                <div className="mt-2 grid grid-cols-2 gap-x-6 gap-y-1 text-sm text-muted-foreground md:grid-cols-4">
                  <div>
                    <span className="font-medium">Qty:</span> {item.quantity}
                  </div>
                  <div>
                    <span className="font-medium">Location:</span> {item.location}
                  </div>
                  <div>
                    <span className="font-medium">Cost/Unit:</span> ${item.costPerUnit.toFixed(2)}
                  </div>
                  <div>
                    <span className="font-medium">Total:</span> ${(item.costPerUnit * item.quantity).toFixed(2)}
                  </div>
                </div>
                {item.notes && <p className="mt-2 text-sm text-muted-foreground">{item.notes}</p>}
              </div>
              <div className="flex gap-2">
                <Button variant="ghost" size="icon" onClick={() => handleEdit(item)}>
                  <Edit className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" onClick={() => handleDelete(item.id)}>
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {editingItem && <EditInventoryDialog item={editingItem} onClose={handleEditComplete} />}
    </>
  )
}
