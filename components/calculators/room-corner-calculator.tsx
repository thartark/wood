"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

export function RoomCornerCalculator() {
  const [measuredAngle, setMeasuredAngle] = useState("87")
  const [cornerType, setCornerType] = useState<"inside" | "outside">("inside")

  const calculate = () => {
    const angle = Number.parseFloat(measuredAngle) || 90

    if (angle <= 0 || angle >= 180) {
      return null
    }

    // Calculate miter angles for non-square corners
    const miterAngle = angle / 2

    // Calculate how far off from square
    const deviation = Math.abs(90 - angle)

    // Calculate expected gap if cut at 45°
    const gapAt45 = Math.tan(((deviation / 2) * Math.PI) / 180) * 3.5 // assuming 3.5" baseboard

    return {
      miterAngle: miterAngle.toFixed(2),
      deviation: deviation.toFixed(2),
      expectedGap: gapAt45.toFixed(3),
      splitDifference: ((90 - miterAngle) / 2).toFixed(2),
    }
  }

  const results = calculate()

  return (
    <Card>
      <CardHeader>
        <CardTitle>Room Corner Correction</CardTitle>
        <CardDescription>Calculate miter angles for non-square corners in old houses</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="measured-angle">Measured Corner Angle (degrees)</Label>
            <Input
              id="measured-angle"
              type="number"
              value={measuredAngle}
              onChange={(e) => setMeasuredAngle(e.target.value)}
              step="0.1"
              min="1"
              max="179"
            />
            <p className="text-xs text-muted-foreground">
              Use a digital angle finder or bevel gauge to measure actual corner
            </p>
          </div>
          <div className="space-y-2">
            <Label>Corner Type</Label>
            <RadioGroup value={cornerType} onValueChange={(value) => setCornerType(value as "inside" | "outside")}>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="inside" id="inside" />
                <Label htmlFor="inside">Inside Corner</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="outside" id="outside" />
                <Label htmlFor="outside">Outside Corner</Label>
              </div>
            </RadioGroup>
          </div>
        </div>

        {results && (
          <div className="space-y-4 rounded-lg border bg-muted/50 p-4">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">Corrected Miter Angle</h3>
              <p className="text-3xl font-bold">{results.miterAngle}°</p>
            </div>

            {Number.parseFloat(results.deviation) > 1 && (
              <div className="rounded border border-amber-200 bg-amber-50 p-3 dark:border-amber-900 dark:bg-amber-950">
                <p className="text-sm font-medium">Corner Deviation from Square</p>
                <p className="text-lg font-semibold">{results.deviation}° off from 90°</p>
                <p className="text-xs text-muted-foreground">
                  Expected gap if cut at 45°: approximately {results.expectedGap}" on a 3.5" board
                </p>
              </div>
            )}

            <div className="space-y-2 border-t pt-3">
              <h4 className="text-sm font-medium">Installation Tips</h4>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>
                  • Set both miter cuts to {results.miterAngle}° for {cornerType} corner
                </li>
                <li>• Test fit before final installation</li>
                <li>• Consider caulking small gaps for painted trim</li>
                <li>
                  • For stained trim, split the difference: adjust one piece {results.splitDifference}° closer to 45°
                </li>
                <li>• Check multiple points along wall - some corners vary along their length</li>
              </ul>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
