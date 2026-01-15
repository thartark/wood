"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Calculator } from "lucide-react"

export function PolygonCalculator() {
  const [sides, setSides] = useState("6")
  const [sideLength, setSideLength] = useState("")
  const [miterAngle, setMiterAngle] = useState<number | null>(null)
  const [interiorAngle, setInteriorAngle] = useState<number | null>(null)
  const [radius, setRadius] = useState<number | null>(null)

  const calculate = () => {
    const numSides = Number.parseInt(sides)
    const length = Number.parseFloat(sideLength)

    if (isNaN(numSides) || numSides < 3) {
      alert("Please enter at least 3 sides")
      return
    }

    // Interior angle of a regular polygon
    const interior = ((numSides - 2) * 180) / numSides

    // Miter angle is half of the corner angle
    // Corner angle = 180 - interior angle
    const cornerAngle = 180 - interior
    const miter = cornerAngle / 2

    setInteriorAngle(interior)
    setMiterAngle(miter)

    // Calculate radius if side length is provided
    if (!isNaN(length) && length > 0) {
      const rad = length / (2 * Math.sin(Math.PI / numSides))
      setRadius(rad)
    } else {
      setRadius(null)
    }
  }

  const reset = () => {
    setSides("6")
    setSideLength("")
    setMiterAngle(null)
    setInteriorAngle(null)
    setRadius(null)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Polygon Calculator</CardTitle>
        <CardDescription>Calculate angles and dimensions for regular polygons</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="sides">Number of Sides</Label>
              <Input
                id="sides"
                type="number"
                value={sides}
                onChange={(e) => setSides(e.target.value)}
                placeholder="6"
                min="3"
                step="1"
              />
              <p className="text-sm text-muted-foreground">Must be 3 or more</p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="side-length">Side Length (optional)</Label>
              <Input
                id="side-length"
                type="number"
                value={sideLength}
                onChange={(e) => setSideLength(e.target.value)}
                placeholder="10"
                step="0.125"
              />
              <p className="text-sm text-muted-foreground">In inches or cm</p>
            </div>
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

        {miterAngle !== null && interiorAngle !== null && (
          <div className="space-y-4 rounded-lg border border-border bg-muted/50 p-6">
            <h3 className="font-semibold text-foreground">Results</h3>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">Miter Angle</p>
                <p className="text-2xl font-bold text-primary">{miterAngle.toFixed(2)}°</p>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">Interior Angle</p>
                <p className="text-2xl font-bold text-accent">{interiorAngle.toFixed(2)}°</p>
              </div>
              {radius !== null && (
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Radius</p>
                  <p className="text-2xl font-bold text-chart-2">{radius.toFixed(3)}</p>
                </div>
              )}
            </div>
            <div className="rounded-lg bg-background p-4">
              <p className="text-sm leading-relaxed text-foreground">
                <strong>How to use:</strong> Cut each of the {sides} pieces with a miter angle of{" "}
                {miterAngle.toFixed(2)}° on both ends (opposite directions). When assembled, they will form a regular
                polygon with {sides} sides.
              </p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
