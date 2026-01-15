"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calculator } from "lucide-react"

export function BoardFeetCalculator() {
  const [thickness, setThickness] = useState("1")
  const [width, setWidth] = useState("6")
  const [length, setLength] = useState("96")
  const [quantity, setQuantity] = useState("1")
  const [unit, setUnit] = useState<"inches" | "feet">("inches")
  const [boardFeet, setBoardFeet] = useState<number | null>(null)
  const [pricePerBF, setPricePerBF] = useState("")
  const [totalCost, setTotalCost] = useState<number | null>(null)

  const calculate = () => {
    let t = Number.parseFloat(thickness)
    let w = Number.parseFloat(width)
    let l = Number.parseFloat(length)
    const q = Number.parseFloat(quantity)

    if (isNaN(t) || isNaN(w) || isNaN(l) || isNaN(q) || t <= 0 || w <= 0 || l <= 0 || q <= 0) {
      alert("Please enter valid dimensions")
      return
    }

    // Convert to inches if in feet
    if (unit === "feet") {
      t *= 12
      w *= 12
      l *= 12
    }

    // Board feet formula: (Thickness × Width × Length) / 144 × Quantity
    const bf = ((t * w * l) / 144) * q

    setBoardFeet(bf)

    // Calculate cost if price per board foot is provided
    const price = Number.parseFloat(pricePerBF)
    if (!isNaN(price) && price > 0) {
      setTotalCost(bf * price)
    } else {
      setTotalCost(null)
    }
  }

  const reset = () => {
    setThickness("1")
    setWidth("6")
    setLength("96")
    setQuantity("1")
    setUnit("inches")
    setPricePerBF("")
    setBoardFeet(null)
    setTotalCost(null)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Board Feet Calculator</CardTitle>
        <CardDescription>Calculate board feet and material costs for lumber</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="unit">Unit of Measurement</Label>
            <Select value={unit} onValueChange={(value: "inches" | "feet") => setUnit(value)}>
              <SelectTrigger id="unit">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="inches">Inches</SelectItem>
                <SelectItem value="feet">Feet</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="thickness">Thickness ({unit})</Label>
              <Input
                id="thickness"
                type="number"
                value={thickness}
                onChange={(e) => setThickness(e.target.value)}
                placeholder="1"
                step={unit === "inches" ? "0.125" : "0.01"}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="width">Width ({unit})</Label>
              <Input
                id="width"
                type="number"
                value={width}
                onChange={(e) => setWidth(e.target.value)}
                placeholder="6"
                step={unit === "inches" ? "0.125" : "0.01"}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="length">Length ({unit})</Label>
              <Input
                id="length"
                type="number"
                value={length}
                onChange={(e) => setLength(e.target.value)}
                placeholder="96"
                step={unit === "inches" ? "0.125" : "0.01"}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="quantity">Quantity</Label>
              <Input
                id="quantity"
                type="number"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                placeholder="1"
                min="1"
                step="1"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="price">Price per Board Foot (optional)</Label>
            <Input
              id="price"
              type="number"
              value={pricePerBF}
              onChange={(e) => setPricePerBF(e.target.value)}
              placeholder="3.50"
              step="0.01"
            />
          </div>

          <div className="flex gap-3">
            <Button onClick={calculate} className="gap-2">
              <Calculator className="h-4 w-4" />
              Calculate
            </Button>
            <Button onClick={reset} variant="outline">
              Reset
            </Button>
          </div>
        </div>

        {boardFeet !== null && (
          <div className="space-y-4 rounded-lg border border-border bg-muted/50 p-6">
            <h3 className="font-semibold text-foreground">Results</h3>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">Total Board Feet</p>
                <p className="text-2xl font-bold text-primary">{boardFeet.toFixed(2)} BF</p>
              </div>
              {totalCost !== null && (
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Total Cost</p>
                  <p className="text-2xl font-bold text-accent">${totalCost.toFixed(2)}</p>
                </div>
              )}
            </div>
            <div className="rounded-lg bg-background p-4">
              <p className="text-sm leading-relaxed text-foreground">
                <strong>Calculation:</strong> ({thickness}" × {width}" × {length}") ÷ 144 × {quantity} ={" "}
                {boardFeet.toFixed(2)} board feet
              </p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
