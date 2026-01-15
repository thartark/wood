"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Calculator } from "lucide-react"

export function MiterCalculator() {
  const [cornerAngle, setCornerAngle] = useState("90")
  const [miterAngle, setMiterAngle] = useState<number | null>(null)
  const [bladeTilt, setBladeTilt] = useState<number | null>(null)

  const calculate = () => {
    const angle = Number.parseFloat(cornerAngle)
    if (isNaN(angle) || angle <= 0 || angle >= 180) {
      alert("Please enter a valid corner angle between 0 and 180 degrees")
      return
    }

    // Miter angle is half of the corner angle
    const miter = angle / 2

    // For a simple miter cut (not compound), blade tilt is 0
    // But we calculate the saw setting which is 90 - miter angle for most saws
    const sawSetting = 90 - miter

    setMiterAngle(miter)
    setBladeTilt(sawSetting)
  }

  const reset = () => {
    setCornerAngle("90")
    setMiterAngle(null)
    setBladeTilt(null)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Miter Angle Calculator</CardTitle>
        <CardDescription>Calculate miter angles for corner joints</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="corner-angle">Corner Angle (degrees)</Label>
            <Input
              id="corner-angle"
              type="number"
              value={cornerAngle}
              onChange={(e) => setCornerAngle(e.target.value)}
              placeholder="90"
              step="0.1"
            />
            <p className="text-sm text-muted-foreground">
              Enter the angle of the corner you want to join (typically 90° for square corners)
            </p>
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

        {miterAngle !== null && (
          <div className="space-y-4 rounded-lg border border-border bg-muted/50 p-6">
            <h3 className="font-semibold text-foreground">Results</h3>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">Miter Angle (each piece)</p>
                <p className="text-2xl font-bold text-primary">{miterAngle.toFixed(2)}°</p>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">Saw Setting (from vertical)</p>
                <p className="text-2xl font-bold text-accent">{bladeTilt?.toFixed(2)}°</p>
              </div>
            </div>
            <div className="rounded-lg bg-background p-4">
              <p className="text-sm leading-relaxed text-foreground">
                <strong>How to use:</strong> Set your miter saw to {bladeTilt?.toFixed(2)}° from vertical (or{" "}
                {miterAngle.toFixed(2)}° on the miter scale). Cut each piece at this angle, and they will form a{" "}
                {cornerAngle}° corner when joined.
              </p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
