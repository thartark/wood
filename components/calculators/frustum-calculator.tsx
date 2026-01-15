"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Box } from "lucide-react"

export function FrustumCalculator() {
  const [sides, setSides] = useState("4")
  const [baseSize, setBaseSize] = useState("")
  const [topSize, setTopSize] = useState("")
  const [height, setHeight] = useState("")
  const [miterAngle, setMiterAngle] = useState<number | null>(null)
  const [bevelAngle, setBevelAngle] = useState<number | null>(null)
  const [faceWidth, setFaceWidth] = useState<number | null>(null)
  const [faceHeight, setFaceHeight] = useState<number | null>(null)

  const calculateFrustum = () => {
    const n = Number.parseInt(sides)
    const base = Number.parseFloat(baseSize)
    const top = Number.parseFloat(topSize)
    const h = Number.parseFloat(height)

    if (n > 0 && base > 0 && top > 0 && h > 0 && base > top) {
      // Calculate miter angle
      const miter = 180 / n
      setMiterAngle(miter)

      // Calculate apothems (distance from center to midpoint of edge)
      const baseApothem = base / (2 * Math.tan(Math.PI / n))
      const topApothem = top / (2 * Math.tan(Math.PI / n))

      // Calculate slant height
      const slantHeight = Math.sqrt(h * h + Math.pow(baseApothem - topApothem, 2))
      setFaceHeight(slantHeight)

      // Calculate face width (trapezoid)
      setFaceWidth(base)

      // Calculate bevel angle
      const bevel = (Math.atan((baseApothem - topApothem) / h) * 180) / Math.PI
      setBevelAngle(bevel)
    }
  }

  const reset = () => {
    setBaseSize("")
    setTopSize("")
    setHeight("")
    setMiterAngle(null)
    setBevelAngle(null)
    setFaceWidth(null)
    setFaceHeight(null)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Box className="h-5 w-5" />
          Frustum Calculator
        </CardTitle>
        <CardDescription>
          Calculate angles for truncated pyramids (tapered planters, lamp shades, trays with sloped sides)
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-4">
          <div className="space-y-2">
            <Label htmlFor="frustum-sides">Number of Sides</Label>
            <Select value={sides} onValueChange={setSides}>
              <SelectTrigger id="frustum-sides">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="4">4 (Square)</SelectItem>
                <SelectItem value="5">5 (Pentagon)</SelectItem>
                <SelectItem value="6">6 (Hexagon)</SelectItem>
                <SelectItem value="8">8 (Octagon)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="frustum-base">Base Size</Label>
            <div className="flex gap-2">
              <Input
                id="frustum-base"
                type="number"
                step="0.125"
                placeholder="e.g., 12"
                value={baseSize}
                onChange={(e) => setBaseSize(e.target.value)}
              />
              <span className="flex items-center text-sm text-muted-foreground">in</span>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="frustum-top">Top Size</Label>
            <div className="flex gap-2">
              <Input
                id="frustum-top"
                type="number"
                step="0.125"
                placeholder="e.g., 8"
                value={topSize}
                onChange={(e) => setTopSize(e.target.value)}
              />
              <span className="flex items-center text-sm text-muted-foreground">in</span>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="frustum-height">Height</Label>
            <div className="flex gap-2">
              <Input
                id="frustum-height"
                type="number"
                step="0.125"
                placeholder="e.g., 6"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
              />
              <span className="flex items-center text-sm text-muted-foreground">in</span>
            </div>
          </div>
        </div>

        <div className="flex gap-2">
          <Button onClick={calculateFrustum} className="flex-1">
            Calculate Frustum
          </Button>
          <Button onClick={reset} variant="outline">
            Reset
          </Button>
        </div>

        {miterAngle !== null && (
          <div className="space-y-4 rounded-lg border bg-muted/50 p-4">
            <h3 className="font-semibold">Frustum Angles</h3>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <div className="text-sm text-muted-foreground">Miter Angle</div>
                <div className="text-2xl font-bold text-primary">{miterAngle.toFixed(2)}°</div>
              </div>

              <div>
                <div className="text-sm text-muted-foreground">Bevel Angle (Slope)</div>
                <div className="text-2xl font-bold text-primary">{bevelAngle?.toFixed(2)}°</div>
              </div>

              <div>
                <div className="text-sm text-muted-foreground">Face Height (Slant)</div>
                <div className="text-2xl font-bold text-primary">{faceHeight?.toFixed(3)}"</div>
              </div>

              <div>
                <div className="text-sm text-muted-foreground">Base Face Width</div>
                <div className="text-2xl font-bold text-primary">{faceWidth?.toFixed(3)}"</div>
              </div>
            </div>

            <div className="space-y-2 rounded border bg-background p-3 text-sm">
              <h4 className="font-semibold">Construction Notes:</h4>
              <ul className="ml-4 list-disc space-y-1 text-muted-foreground">
                <li>
                  Each face is a trapezoid with base {baseSize}" and top {topSize}"
                </li>
                <li>Cut {sides} identical trapezoidal faces</li>
                <li>Set saw blade to {bevelAngle?.toFixed(2)}° for edge bevels</li>
                <li>Miter corners at {miterAngle.toFixed(2)}° for clean joints</li>
                <li>Perfect for planters, serving trays, and decorative boxes</li>
              </ul>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
