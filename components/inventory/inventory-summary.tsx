"use client"

import { useEffect, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { getInventory, getTotalInventoryValue, getLowStockItems } from "@/lib/inventory-storage"

export function InventorySummary() {
  const [totalValue, setTotalValue] = useState(0)
  const [totalItems, setTotalItems] = useState(0)
  const [lowStockCount, setLowStockCount] = useState(0)

  useEffect(() => {
    const inventory = getInventory()
    setTotalItems(inventory.length)
    setTotalValue(getTotalInventoryValue())
    setLowStockCount(getLowStockItems().length)
  }, [])

  return (
    <div className="grid gap-4 md:grid-cols-3">
      <Card>
        <CardContent className="p-6">
          <div className="text-sm text-muted-foreground">Total Items</div>
          <div className="mt-2 text-3xl font-bold">{totalItems}</div>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="p-6">
          <div className="text-sm text-muted-foreground">Total Value</div>
          <div className="mt-2 text-3xl font-bold">${totalValue.toFixed(2)}</div>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="p-6">
          <div className="text-sm text-muted-foreground">Low Stock Items</div>
          <div className="mt-2 text-3xl font-bold">{lowStockCount}</div>
        </CardContent>
      </Card>
    </div>
  )
}
