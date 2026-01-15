"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Move } from "lucide-react"

export function TaperCalculator() {
  const [topWidth, setTopWidth] = useState<string>("2")
  const [bottomWidth, setBottomWidth] = useState<string>("1.5")
  const [taperLength, setTaperLength] = useState<string>("24")
  const [sides, setSides] = useState<string>("2")

  const calculateTaper = () => {
    const top = Number.parseFloat(topWidth)
    const bottom = Number.parseFloat(bottomWidth)
    const length = Number.parseFloat(taperLength)
    const numSides = Number.parseInt(sides)

    if (!top || !bottom || !length || !numSides) return null

    // Total material to remove
    const totalRemoval = top - bottom

    // Per side removal (for 2-sided or 4-sided tapers)
    const perSideRemoval = numSides === 2 ? totalRemoval : totalRemoval / 2

    // Taper angle
    const taperAngle = Math.atan(perSideRemoval / length) * (180 / Math.PI)

    // Jig offset at end (for table saw tapering jig)
    const jigOffset = perSideRemoval

    // Calculate widths at intervals for checking
    const intervals = [0, 0.25, 0.5, 0.75, 1.0]
    const measurements = intervals.map((fraction) => ({
      position: (length * fraction).toFixed(2),
      width: (top - totalRemoval * fraction).toFixed(3),
    }))

    return {
      totalRemoval,
      perSideRemoval,
      taperAngle,
      jigOffset,
      measurements,
      numSides,
    }
  }

  const result = calculateTaper()

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Move className="h-5 w-5" />
          Taper Calculator
        </CardTitle>
        <CardDescription>Calculate taper angles and jig settings for tapered legs and parts</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="topWidth">Top Width (inches)</Label>
            <Input
              id="topWidth"
              type="number"
              step="0.125"
              value={topWidth}
              onChange={(e) => setTopWidth(e.target.value)}
              placeholder="e.g., 2"
            />
            <p className="text-xs text-muted-foreground">Wider end of taper</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="bottomWidth">Bottom Width (inches)</Label>
            <Input
              id="bottomWidth"
              type="number"
              step="0.125"
              value={bottomWidth}
              onChange={(e) => setBottomWidth(e.target.value)}
              placeholder="e.g., 1.5"
            />
            <p className="text-xs text-muted-foreground">Narrow end of taper</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="taperLength">Taper Length (inches)</Label>
            <Input
              id="taperLength"
              type="number"
              step="0.125"
              value={taperLength}
              onChange={(e) => setTaperLength(e.target.value)}
              placeholder="e.g., 24"
            />
            <p className="text-xs text-muted-foreground">Length of tapered section</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="sides">Number of Tapered Sides</Label>
            <Select value={sides} onValueChange={setSides}>
              <SelectTrigger id="sides">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1">1 Side</SelectItem>
                <SelectItem value="2">2 Sides (opposite)</SelectItem>
                <SelectItem value="3">3 Sides</SelectItem>
                <SelectItem value="4">4 Sides (all sides)</SelectItem>
              </SelectContent>
            </Select>
            <p className="text-xs text-muted-foreground">How many sides to taper</p>
          </div>
        </div>

        {result && (
          <div className="space-y-4">
            <div className="grid gap-4 rounded-lg bg-muted p-4 sm:grid-cols-2">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Material to Remove</p>
                <p className="text-2xl font-bold">{result.totalRemoval.toFixed(3)}"</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Per Side Removal</p>
                <p className="text-2xl font-bold">{result.perSideRemoval.toFixed(3)}"</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Taper Angle</p>
                <p className="text-2xl font-bold">{result.taperAngle.toFixed(2)}°</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Jig Offset</p>
                <p className="text-2xl font-bold">{result.jigOffset.toFixed(3)}"</p>
                <p className="text-xs text-muted-foreground">At narrow end</p>
              </div>
            </div>

            <div className="rounded-lg border border-border bg-card p-4">
              <h3 className="mb-3 font-semibold">Tapering Jig Setup</h3>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>• Build jig with {result.jigOffset.toFixed(3)}" offset at narrow end</li>
                <li>• Wide end sits flush against jig fence</li>
                <li>• Narrow end offset by {result.jigOffset.toFixed(3)}"</li>
                {result.numSides === 2 && <li>• After first cut, flip board end-for-end and cut opposite side</li>}
                {result.numSides === 4 && (
                  <>
                    <li>• Cut two opposite sides first</li>
                    <li>• Then cut remaining two sides</li>
                    <li>• Adjust jig for second pair if needed</li>
                  </>
                )}
                <li>• Keep hands clear, use push stick for safety</li>
              </ul>
            </div>

            <div className="rounded-lg border border-border bg-card p-4">
              <h3 className="mb-3 font-semibold">Width Measurements Along Taper</h3>
              <div className="space-y-2">
                {result.measurements.map((m, i) => (
                  <div key={i} className="flex justify-between text-sm">
                    <span className="text-muted-foreground">At {m.position}" from top:</span>
                    <span className="font-mono font-semibold">{m.width}"</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-lg border border-blue-500/20 bg-blue-500/10 p-4">
              <h4 className="mb-2 font-semibold text-blue-700 dark:text-blue-400">Safety Tips</h4>
              <ul className="space-y-1 text-sm text-blue-700 dark:text-blue-400">
                <li>• Always use a tapering jig, never freehand</li>
                <li>• Keep fingers well away from blade</li>
                <li>• Use push stick for last 12" of cut</li>
                <li>• Make sure workpiece is secure in jig</li>
                <li>• Check measurements before cutting</li>
              </ul>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
