"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Calculator } from "lucide-react"

export function CircularArcCalculator() {
  const [arcHeight, setArcHeight] = useState("")
  const [chordLength, setChordLength] = useState("")
  const [radius, setRadius] = useState<number | null>(null)
  const [arcLength, setArcLength] = useState<number | null>(null)
  const [centerOffset, setCenterOffset] = useState<number | null>(null)
  const [angle, setAngle] = useState<number | null>(null)

  const calculateArc = () => {
    const h = Number.parseFloat(arcHeight)
    const c = Number.parseFloat(chordLength)

    if (h > 0 && c > 0) {
      // Calculate radius: R = (h² + (c/2)²) / (2h)
      const r = (h * h + (c / 2) * (c / 2)) / (2 * h)
      setRadius(r)

      // Calculate center offset from chord
      const offset = r - h
      setCenterOffset(offset)

      // Calculate central angle: θ = 2 * arcsin(c / (2R))
      const theta = 2 * Math.asin(c / (2 * r))
      setAngle((theta * 180) / Math.PI)

      // Calculate arc length: L = R * θ
      const arcLen = r * theta
      setArcLength(arcLen)
    }
  }

  const reset = () => {
    setArcHeight("")
    setChordLength("")
    setRadius(null)
    setArcLength(null)
    setCenterOffset(null)
    setAngle(null)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calculator className="h-5 w-5" />
          Circular Arc Calculator
        </CardTitle>
        <CardDescription>
          Calculate radius and center point for curved cuts like arched doorways and cabinet doors
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="arc-height">Arc Height (Rise)</Label>
            <div className="flex gap-2">
              <Input
                id="arc-height"
                type="number"
                step="0.125"
                placeholder="e.g., 4"
                value={arcHeight}
                onChange={(e) => setArcHeight(e.target.value)}
              />
              <span className="flex items-center text-sm text-muted-foreground">in</span>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="chord-length">Chord Length (Span)</Label>
            <div className="flex gap-2">
              <Input
                id="chord-length"
                type="number"
                step="0.125"
                placeholder="e.g., 36"
                value={chordLength}
                onChange={(e) => setChordLength(e.target.value)}
              />
              <span className="flex items-center text-sm text-muted-foreground">in</span>
            </div>
          </div>
        </div>

        <div className="flex gap-2">
          <Button onClick={calculateArc} className="flex-1">
            Calculate Arc
          </Button>
          <Button onClick={reset} variant="outline">
            Reset
          </Button>
        </div>

        {radius !== null && (
          <div className="space-y-4 rounded-lg border bg-muted/50 p-4">
            <h3 className="font-semibold">Arc Results</h3>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <div className="text-sm text-muted-foreground">Radius</div>
                <div className="text-2xl font-bold text-primary">{radius.toFixed(3)}"</div>
              </div>

              <div>
                <div className="text-sm text-muted-foreground">Center Offset</div>
                <div className="text-2xl font-bold text-primary">{centerOffset?.toFixed(3)}"</div>
              </div>

              <div>
                <div className="text-sm text-muted-foreground">Arc Length</div>
                <div className="text-2xl font-bold text-primary">{arcLength?.toFixed(3)}"</div>
              </div>

              <div>
                <div className="text-sm text-muted-foreground">Central Angle</div>
                <div className="text-2xl font-bold text-primary">{angle?.toFixed(2)}°</div>
              </div>
            </div>

            <div className="space-y-2 rounded border bg-background p-3 text-sm">
              <h4 className="font-semibold">Trammel Setup Instructions:</h4>
              <ol className="ml-4 list-decimal space-y-1 text-muted-foreground">
                <li>Mark the center point of your chord (span)</li>
                <li>Measure down {centerOffset?.toFixed(3)}" from the chord to find the circle center</li>
                <li>Set your trammel or beam compass to {radius.toFixed(3)}" radius</li>
                <li>Place the pivot point at the calculated center</li>
                <li>Scribe the arc across your workpiece</li>
              </ol>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
