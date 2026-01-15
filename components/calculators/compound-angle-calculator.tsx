"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Calculator } from "lucide-react"

export function CompoundAngleCalculator() {
  const [cornerAngle, setCornerAngle] = useState("90")
  const [slopeAngle, setSlopeAngle] = useState("45")
  const [miterAngle, setMiterAngle] = useState<number | null>(null)
  const [bevelAngle, setBevelAngle] = useState<number | null>(null)

  const calculate = () => {
    const corner = Number.parseFloat(cornerAngle)
    const slope = Number.parseFloat(slopeAngle)

    if (isNaN(corner) || isNaN(slope) || corner <= 0 || corner >= 180 || slope <= 0 || slope >= 90) {
      alert("Please enter valid angles")
      return
    }

    // Convert to radians
    const cornerRad = (corner * Math.PI) / 180
    const slopeRad = (slope * Math.PI) / 180

    // Compound angle formulas
    const miter = Math.atan(Math.cos(slopeRad) * Math.tan(cornerRad / 2))
    const bevel = Math.asin(Math.sin(slopeRad) * Math.sin(cornerRad / 2))

    // Convert back to degrees
    const miterDeg = (miter * 180) / Math.PI
    const bevelDeg = (bevel * 180) / Math.PI

    setMiterAngle(miterDeg)
    setBevelAngle(bevelDeg)
  }

  const reset = () => {
    setCornerAngle("90")
    setSlopeAngle("45")
    setMiterAngle(null)
    setBevelAngle(null)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Compound Angle Calculator</CardTitle>
        <CardDescription>Calculate compound miter and bevel angles for angled joints</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="corner-angle-compound">Corner Angle (degrees)</Label>
              <Input
                id="corner-angle-compound"
                type="number"
                value={cornerAngle}
                onChange={(e) => setCornerAngle(e.target.value)}
                placeholder="90"
                step="0.1"
              />
              <p className="text-sm text-muted-foreground">Horizontal angle of the corner</p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="slope-angle">Slope Angle (degrees)</Label>
              <Input
                id="slope-angle"
                type="number"
                value={slopeAngle}
                onChange={(e) => setSlopeAngle(e.target.value)}
                placeholder="45"
                step="0.1"
              />
              <p className="text-sm text-muted-foreground">Vertical angle from horizontal</p>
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

        {miterAngle !== null && bevelAngle !== null && (
          <div className="space-y-4 rounded-lg border border-border bg-muted/50 p-6">
            <h3 className="font-semibold text-foreground">Results</h3>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">Miter Angle</p>
                <p className="text-2xl font-bold text-primary">{miterAngle.toFixed(2)}°</p>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">Bevel Angle</p>
                <p className="text-2xl font-bold text-accent">{bevelAngle.toFixed(2)}°</p>
              </div>
            </div>
            <div className="rounded-lg bg-background p-4">
              <p className="text-sm leading-relaxed text-foreground">
                <strong>How to use:</strong> Set your saw to a miter angle of {miterAngle.toFixed(2)}° and a bevel angle
                of {bevelAngle.toFixed(2)}°. This combination will create a compound angle cut for your angled corner
                joint.
              </p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
