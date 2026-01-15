"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Info } from "lucide-react"

export function DowelJointCalculator() {
  const [stockThickness, setStockThickness] = useState("0.75")
  const [jointLength, setJointLength] = useState("12")
  const [dowelDiameter, setDowelDiameter] = useState("0.375")

  const thickness = Number.parseFloat(stockThickness) || 0
  const length = Number.parseFloat(jointLength) || 0
  const diameter = Number.parseFloat(dowelDiameter) || 0

  // Calculate dowel specifications
  const dowelSpacing = diameter * 4 // 4x dowel diameter
  const numberOfDowels = Math.max(2, Math.floor(length / dowelSpacing) + 1)
  const actualSpacing = length / (numberOfDowels - 1)
  const holeDepth = thickness * 0.6 // 60% of stock thickness
  const dowelLength = holeDepth * 2 - 0.125 // Both sides minus gap
  const pilotHoleDiameter = diameter - 0.005 // Slightly smaller for tight fit

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Dowel Joint Calculator</CardTitle>
          <CardDescription>Calculate dowel spacing, hole depth, and dowel lengths for strong joints</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-3">
            <div className="space-y-2">
              <Label htmlFor="dowel-stock-thickness">Stock Thickness (inches)</Label>
              <Input
                id="dowel-stock-thickness"
                type="number"
                value={stockThickness}
                onChange={(e) => setStockThickness(e.target.value)}
                step="0.125"
                min="0"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="joint-length">Joint Length (inches)</Label>
              <Input
                id="joint-length"
                type="number"
                value={jointLength}
                onChange={(e) => setJointLength(e.target.value)}
                step="0.5"
                min="0"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="dowel-diameter">Dowel Diameter</Label>
              <Select value={dowelDiameter} onValueChange={setDowelDiameter}>
                <SelectTrigger id="dowel-diameter">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="0.25">1/4"</SelectItem>
                  <SelectItem value="0.3125">5/16"</SelectItem>
                  <SelectItem value="0.375">3/8"</SelectItem>
                  <SelectItem value="0.5">1/2"</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {thickness > 0 && length > 0 && diameter > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Dowel Joint Specifications</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-3">
              <div className="rounded-lg border bg-muted/50 p-4">
                <div className="text-sm text-muted-foreground">Number of Dowels</div>
                <div className="text-2xl font-bold text-foreground">{numberOfDowels}</div>
                <div className="mt-1 text-xs text-muted-foreground">For this joint</div>
              </div>

              <div className="rounded-lg border bg-muted/50 p-4">
                <div className="text-sm text-muted-foreground">Dowel Spacing</div>
                <div className="text-2xl font-bold text-foreground">{actualSpacing.toFixed(3)}"</div>
                <div className="mt-1 text-xs text-muted-foreground">Center to center</div>
              </div>

              <div className="rounded-lg border bg-muted/50 p-4">
                <div className="text-sm text-muted-foreground">Dowel Length</div>
                <div className="text-2xl font-bold text-foreground">{dowelLength.toFixed(3)}"</div>
                <div className="mt-1 text-xs text-muted-foreground">Cut to length</div>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <div className="mb-2 text-sm font-medium">Hole Specifications</div>
                <div className="space-y-2 rounded-lg border p-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Drill Bit Size:</span>
                    <span className="font-medium">{pilotHoleDiameter.toFixed(3)}"</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Hole Depth:</span>
                    <span className="font-medium">{holeDepth.toFixed(3)}"</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Edge Distance:</span>
                    <span className="font-medium">{(actualSpacing / 2).toFixed(3)}"</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Depth Stop:</span>
                    <span className="font-medium">{(holeDepth + 0.0625).toFixed(3)}"</span>
                  </div>
                </div>
              </div>

              <div>
                <div className="mb-2 text-sm font-medium">Dowel Spacing Pattern</div>
                <div className="space-y-2 rounded-lg border p-3">
                  {Array.from({ length: numberOfDowels }, (_, i) => (
                    <div key={i} className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Dowel {i + 1}:</span>
                      <span className="font-medium">
                        {i === 0 ? (actualSpacing / 2).toFixed(3) : (i * actualSpacing + actualSpacing / 2).toFixed(3)}"
                        from edge
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <Alert>
              <Info className="h-4 w-4" />
              <AlertDescription>
                <div className="space-y-2 text-sm">
                  <p className="font-medium">Doweling Guidelines:</p>
                  <ul className="list-disc space-y-1 pl-5">
                    <li>Use a doweling jig for accurate, perpendicular holes</li>
                    <li>Drill bit should be 0.005" smaller than dowel for snug fit</li>
                    <li>Add depth stop to drill at {(holeDepth + 0.0625).toFixed(3)}" (includes clearance)</li>
                    <li>Fluted dowels allow glue and air to escape</li>
                    <li>Space dowels 4x their diameter apart (minimum 3x)</li>
                    <li>Keep dowels at least {diameter.toFixed(3)}" from board edges</li>
                    <li>Chamfer dowel ends for easier insertion</li>
                  </ul>
                </div>
              </AlertDescription>
            </Alert>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
