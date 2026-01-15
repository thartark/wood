"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function ComplexMiterCalculator() {
  const [boardAWidth, setBoardAWidth] = useState("2")
  const [boardBWidth, setBoardBWidth] = useState("6")
  const [cornerAngle, setCornerAngle] = useState("90")

  const calculate = () => {
    const widthA = Number.parseFloat(boardAWidth) || 0
    const widthB = Number.parseFloat(boardBWidth) || 0
    const angle = Number.parseFloat(cornerAngle) || 90

    if (widthA <= 0 || widthB <= 0 || angle <= 0) {
      return null
    }

    // Convert to radians
    const angleRad = (angle * Math.PI) / 180

    // Calculate miter angles for different width boards
    // Using trigonometry to find the angle each board needs
    const miterA = Math.atan((widthB * Math.sin(angleRad)) / (widthA + widthB * Math.cos(angleRad)))
    const miterB = angleRad - miterA

    // Convert back to degrees
    const miterADeg = (miterA * 180) / Math.PI
    const miterBDeg = (miterB * 180) / Math.PI

    // Backing bevel may be needed for tight fit
    const backingBevel = Math.atan((widthB - widthA) / (widthA + widthB)) * (180 / Math.PI)

    return {
      miterA: miterADeg.toFixed(2),
      miterB: miterBDeg.toFixed(2),
      backingBevel: Math.abs(backingBevel).toFixed(2),
    }
  }

  const results = calculate()

  return (
    <Card>
      <CardHeader>
        <CardTitle>Complex Miter Calculator</CardTitle>
        <CardDescription>Calculate miter angles for different-width boards meeting at a corner</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid gap-4 md:grid-cols-3">
          <div className="space-y-2">
            <Label htmlFor="board-a-width">Board A Width (inches)</Label>
            <Input
              id="board-a-width"
              type="number"
              value={boardAWidth}
              onChange={(e) => setBoardAWidth(e.target.value)}
              step="0.125"
              min="0"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="board-b-width">Board B Width (inches)</Label>
            <Input
              id="board-b-width"
              type="number"
              value={boardBWidth}
              onChange={(e) => setBoardBWidth(e.target.value)}
              step="0.125"
              min="0"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="corner-angle-complex">Corner Angle (degrees)</Label>
            <Input
              id="corner-angle-complex"
              type="number"
              value={cornerAngle}
              onChange={(e) => setCornerAngle(e.target.value)}
              step="0.1"
              min="1"
              max="179"
            />
          </div>
        </div>

        {results && (
          <div className="space-y-4 rounded-lg border bg-muted/50 p-4">
            <h3 className="font-semibold">Cutting Angles</h3>
            <div className="grid gap-3 md:grid-cols-2">
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">Board A Miter Angle</p>
                <p className="text-2xl font-bold">{results.miterA}°</p>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">Board B Miter Angle</p>
                <p className="text-2xl font-bold">{results.miterB}°</p>
              </div>
            </div>
            {Number.parseFloat(results.backingBevel) > 0.5 && (
              <div className="rounded border border-amber-200 bg-amber-50 p-3 dark:border-amber-900 dark:bg-amber-950">
                <p className="text-sm font-medium">Backing Bevel Recommended</p>
                <p className="text-lg font-semibold">{results.backingBevel}°</p>
                <p className="text-xs text-muted-foreground">
                  Apply backing bevel for tighter joint when board widths differ significantly
                </p>
              </div>
            )}
            <div className="space-y-2 border-t pt-3">
              <h4 className="text-sm font-medium">Setup Instructions</h4>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>
                  1. Set miter saw to {results.miterA}° for board A ({boardAWidth}" wide)
                </li>
                <li>
                  2. Set miter saw to {results.miterB}° for board B ({boardBWidth}" wide)
                </li>
                <li>3. Test fit and adjust as needed for perfect joint</li>
                {Number.parseFloat(results.backingBevel) > 0.5 && (
                  <li>4. Apply {results.backingBevel}° backing bevel if gap appears at back of joint</li>
                )}
              </ul>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
