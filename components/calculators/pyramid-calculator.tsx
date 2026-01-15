"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Triangle } from "lucide-react"

export function PyramidCalculator() {
  const [sides, setSides] = useState("4")
  const [baseSize, setBaseSize] = useState("")
  const [height, setHeight] = useState("")
  const [miterAngle, setMiterAngle] = useState<number | null>(null)
  const [bevelAngle, setBevelAngle] = useState<number | null>(null)
  const [edgeLength, setEdgeLength] = useState<number | null>(null)
  const [dihedralAngle, setDihedralAngle] = useState<number | null>(null)

  const calculatePyramid = () => {
    const n = Number.parseInt(sides)
    const base = Number.parseFloat(baseSize)
    const h = Number.parseFloat(height)

    if (n > 0 && base > 0 && h > 0) {
      // Calculate miter angle (angle between adjacent faces at base)
      const miter = 180 / n
      setMiterAngle(miter)

      // Calculate apothem (distance from center to midpoint of base edge)
      const apothem = base / (2 * Math.tan(Math.PI / n))

      // Calculate slant height (from apex to midpoint of base edge)
      const slantHeight = Math.sqrt(h * h + apothem * apothem)

      // Calculate bevel angle (tilt of each face)
      const bevel = (Math.atan(h / apothem) * 180) / Math.PI
      setBevelAngle(bevel)

      // Calculate edge length (from apex to base corner)
      const halfBase = base / (2 * Math.sin(Math.PI / n))
      const edge = Math.sqrt(h * h + halfBase * halfBase)
      setEdgeLength(edge)

      // Calculate dihedral angle (angle between two adjacent faces)
      const dihedral = 2 * Math.atan(Math.cos(Math.PI / n) * Math.tan(Math.atan(h / apothem)))
      setDihedralAngle((dihedral * 180) / Math.PI)
    }
  }

  const reset = () => {
    setBaseSize("")
    setHeight("")
    setMiterAngle(null)
    setBevelAngle(null)
    setEdgeLength(null)
    setDihedralAngle(null)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Triangle className="h-5 w-5" />
          Pyramid Calculator
        </CardTitle>
        <CardDescription>
          Calculate all angles for pyramid construction (boxes, vessels, decorative pieces)
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="space-y-2">
            <Label htmlFor="pyramid-sides">Number of Sides</Label>
            <Select value={sides} onValueChange={setSides}>
              <SelectTrigger id="pyramid-sides">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="3">3 (Triangle)</SelectItem>
                <SelectItem value="4">4 (Square)</SelectItem>
                <SelectItem value="5">5 (Pentagon)</SelectItem>
                <SelectItem value="6">6 (Hexagon)</SelectItem>
                <SelectItem value="8">8 (Octagon)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="base-size">Base Size (Side Length)</Label>
            <div className="flex gap-2">
              <Input
                id="base-size"
                type="number"
                step="0.125"
                placeholder="e.g., 8"
                value={baseSize}
                onChange={(e) => setBaseSize(e.target.value)}
              />
              <span className="flex items-center text-sm text-muted-foreground">in</span>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="pyramid-height">Height</Label>
            <div className="flex gap-2">
              <Input
                id="pyramid-height"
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
          <Button onClick={calculatePyramid} className="flex-1">
            Calculate Pyramid
          </Button>
          <Button onClick={reset} variant="outline">
            Reset
          </Button>
        </div>

        {miterAngle !== null && (
          <div className="space-y-4 rounded-lg border bg-muted/50 p-4">
            <h3 className="font-semibold">Pyramid Angles</h3>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <div className="text-sm text-muted-foreground">Miter Angle (Base Joints)</div>
                <div className="text-2xl font-bold text-primary">{miterAngle.toFixed(2)}°</div>
              </div>

              <div>
                <div className="text-sm text-muted-foreground">Bevel Angle (Face Tilt)</div>
                <div className="text-2xl font-bold text-primary">{bevelAngle?.toFixed(2)}°</div>
              </div>

              <div>
                <div className="text-sm text-muted-foreground">Edge Length (Apex to Corner)</div>
                <div className="text-2xl font-bold text-primary">{edgeLength?.toFixed(3)}"</div>
              </div>

              <div>
                <div className="text-sm text-muted-foreground">Dihedral Angle (Face to Face)</div>
                <div className="text-2xl font-bold text-primary">{dihedralAngle?.toFixed(2)}°</div>
              </div>
            </div>

            <div className="space-y-2 rounded border bg-background p-3 text-sm">
              <h4 className="font-semibold">Cutting Instructions:</h4>
              <ol className="ml-4 list-decimal space-y-1 text-muted-foreground">
                <li>Cut {sides} identical triangular faces</li>
                <li>Each face should have base width of {baseSize}" and height based on slant height</li>
                <li>Set table saw blade to {bevelAngle?.toFixed(2)}° for edge bevels</li>
                <li>Miter each base edge at {miterAngle.toFixed(2)}° for proper fit</li>
                <li>Assemble faces around center apex point</li>
              </ol>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
