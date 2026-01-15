"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function ProjectCostCalculator() {
  const [materialCost, setMaterialCost] = useState("500")
  const [hardwareCost, setHardwareCost] = useState("150")
  const [finishCost, setFinishCost] = useState("75")
  const [laborHours, setLaborHours] = useState("40")
  const [hourlyRate, setHourlyRate] = useState("50")
  const [overheadPercent, setOverheadPercent] = useState("25")
  const [profitMargin, setProfitMargin] = useState("30")

  const calculate = () => {
    const materials = Number.parseFloat(materialCost) || 0
    const hardware = Number.parseFloat(hardwareCost) || 0
    const finish = Number.parseFloat(finishCost) || 0
    const hours = Number.parseFloat(laborHours) || 0
    const rate = Number.parseFloat(hourlyRate) || 0
    const overhead = Number.parseFloat(overheadPercent) / 100 || 0
    const profit = Number.parseFloat(profitMargin) / 100 || 0

    const totalMaterials = materials + hardware + finish
    const laborCost = hours * rate
    const subtotal = totalMaterials + laborCost
    const overheadCost = subtotal * overhead
    const totalCost = subtotal + overheadCost
    const profitAmount = totalCost * profit
    const finalPrice = totalCost + profitAmount

    return {
      materials: totalMaterials.toFixed(2),
      labor: laborCost.toFixed(2),
      overhead: overheadCost.toFixed(2),
      subtotal: totalCost.toFixed(2),
      profit: profitAmount.toFixed(2),
      finalPrice: finalPrice.toFixed(2),
      profitMarginPercent: profit * 100,
    }
  }

  const results = calculate()

  return (
    <Card>
      <CardHeader>
        <CardTitle>Project Cost Calculator</CardTitle>
        <CardDescription>Calculate total project cost including materials, labor, overhead, and profit</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <h3 className="font-semibold">Material Costs</h3>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="space-y-2">
              <Label htmlFor="material-cost">Lumber & Sheet Goods</Label>
              <Input
                id="material-cost"
                type="number"
                value={materialCost}
                onChange={(e) => setMaterialCost(e.target.value)}
                step="0.01"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="hardware-cost">Hardware & Fasteners</Label>
              <Input
                id="hardware-cost"
                type="number"
                value={hardwareCost}
                onChange={(e) => setHardwareCost(e.target.value)}
                step="0.01"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="finish-cost">Finishing Materials</Label>
              <Input
                id="finish-cost"
                type="number"
                value={finishCost}
                onChange={(e) => setFinishCost(e.target.value)}
                step="0.01"
              />
            </div>
          </div>
        </div>

        <div className="space-y-4 border-t pt-4">
          <h3 className="font-semibold">Labor Costs</h3>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="labor-hours">Total Labor Hours</Label>
              <Input
                id="labor-hours"
                type="number"
                value={laborHours}
                onChange={(e) => setLaborHours(e.target.value)}
                step="0.5"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="hourly-rate">Hourly Rate ($)</Label>
              <Input
                id="hourly-rate"
                type="number"
                value={hourlyRate}
                onChange={(e) => setHourlyRate(e.target.value)}
                step="5"
              />
            </div>
          </div>
        </div>

        <div className="space-y-4 border-t pt-4">
          <h3 className="font-semibold">Business Costs</h3>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="overhead">Overhead (%)</Label>
              <Input
                id="overhead"
                type="number"
                value={overheadPercent}
                onChange={(e) => setOverheadPercent(e.target.value)}
                step="5"
              />
              <p className="text-xs text-muted-foreground">Shop rent, utilities, tool depreciation, insurance</p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="profit">Profit Margin (%)</Label>
              <Input
                id="profit"
                type="number"
                value={profitMargin}
                onChange={(e) => setProfitMargin(e.target.value)}
                step="5"
              />
            </div>
          </div>
        </div>

        <div className="space-y-4 rounded-lg border bg-muted/50 p-4">
          <h3 className="font-semibold">Cost Breakdown</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Total Materials</span>
              <span className="font-semibold">${results.materials}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Labor Cost</span>
              <span className="font-semibold">${results.labor}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Overhead ({overheadPercent}%)</span>
              <span className="font-semibold">${results.overhead}</span>
            </div>
            <div className="flex items-center justify-between border-t pt-2">
              <span className="text-sm text-muted-foreground">Total Cost</span>
              <span className="font-semibold">${results.subtotal}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Profit ({profitMargin}%)</span>
              <span className="font-semibold text-green-600 dark:text-green-400">${results.profit}</span>
            </div>
            <div className="flex items-center justify-between border-t pt-3">
              <span className="text-lg font-semibold">Client Price</span>
              <span className="text-3xl font-bold text-primary">${results.finalPrice}</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
