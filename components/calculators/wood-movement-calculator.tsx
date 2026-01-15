"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { AlertCircle } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"

// Wood species expansion coefficients (% change per 1% moisture change)
const WOOD_SPECIES = {
  "White Oak": { radial: 0.165, tangential: 0.337 },
  "Red Oak": { radial: 0.16, tangential: 0.369 },
  "Hard Maple": { radial: 0.147, tangential: 0.31 },
  "Soft Maple": { radial: 0.142, tangential: 0.281 },
  "Black Walnut": { radial: 0.193, tangential: 0.305 },
  Cherry: { radial: 0.153, tangential: 0.253 },
  Ash: { radial: 0.163, tangential: 0.253 },
  Birch: { radial: 0.201, tangential: 0.317 },
  Poplar: { radial: 0.15, tangential: 0.33 },
  "Pine (White)": { radial: 0.079, tangential: 0.194 },
  "Pine (Yellow)": { radial: 0.157, tangential: 0.253 },
  "Douglas Fir": { radial: 0.157, tangential: 0.253 },
  Cedar: { radial: 0.089, tangential: 0.158 },
  Mahogany: { radial: 0.147, tangential: 0.201 },
  Teak: { radial: 0.085, tangential: 0.194 },
}

export function WoodMovementCalculator() {
  const [species, setSpecies] = useState("White Oak")
  const [width, setWidth] = useState("")
  const [orientation, setOrientation] = useState<"tangential" | "radial">("tangential")
  const [currentMoisture, setCurrentMoisture] = useState("")
  const [targetMoisture, setTargetMoisture] = useState("")

  const calculate = () => {
    const w = Number.parseFloat(width)
    const current = Number.parseFloat(currentMoisture)
    const target = Number.parseFloat(targetMoisture)

    if (!w || !current || !target) return null

    const moistureChange = target - current
    const coefficient = WOOD_SPECIES[species as keyof typeof WOOD_SPECIES][orientation]
    const percentChange = coefficient * moistureChange
    const dimensionChange = (w * percentChange) / 100
    const finalWidth = w + dimensionChange

    return {
      dimensionChange: Math.abs(dimensionChange),
      finalWidth,
      percentChange: Math.abs(percentChange),
      expanding: dimensionChange > 0,
    }
  }

  const result = calculate()

  return (
    <Card>
      <CardHeader>
        <CardTitle>Wood Movement Calculator</CardTitle>
        <CardDescription>Calculate dimensional changes due to seasonal moisture fluctuations</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="species">Wood Species</Label>
            <Select value={species} onValueChange={setSpecies}>
              <SelectTrigger id="species">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {Object.keys(WOOD_SPECIES).map((s) => (
                  <SelectItem key={s} value={s}>
                    {s}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="orientation">Grain Orientation</Label>
            <Select value={orientation} onValueChange={(v: any) => setOrientation(v)}>
              <SelectTrigger id="orientation">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="tangential">Tangential (Flat Sawn)</SelectItem>
                <SelectItem value="radial">Radial (Quarter Sawn)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="width">Board Width (inches)</Label>
            <Input
              id="width"
              type="number"
              step="0.125"
              value={width}
              onChange={(e) => setWidth(e.target.value)}
              placeholder="12"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="currentMC">Current Moisture Content (%)</Label>
            <Input
              id="currentMC"
              type="number"
              step="0.5"
              value={currentMoisture}
              onChange={(e) => setCurrentMoisture(e.target.value)}
              placeholder="8"
            />
          </div>

          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="targetMC">Expected Moisture Content (%)</Label>
            <Input
              id="targetMC"
              type="number"
              step="0.5"
              value={targetMoisture}
              onChange={(e) => setTargetMoisture(e.target.value)}
              placeholder="12"
            />
          </div>
        </div>

        {result && (
          <div className="space-y-4">
            <div className="rounded-lg border border-primary/20 bg-primary/5 p-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Wood Movement:</span>
                  <span className="text-2xl font-bold">
                    {result.expanding ? "+" : "-"}
                    {result.dimensionChange.toFixed(4)}"
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Final Width:</span>
                  <span className="text-lg font-semibold">{result.finalWidth.toFixed(4)}"</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Percent Change:</span>
                  <span className="text-sm">{result.percentChange.toFixed(3)}%</span>
                </div>
              </div>
            </div>

            <Alert>
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                <strong>Design Recommendations:</strong>
                <ul className="mt-2 ml-4 list-disc space-y-1 text-sm">
                  <li>Allow for {result.dimensionChange > 0.125 ? "significant" : "moderate"} movement in joinery</li>
                  <li>Use expansion slots or breadboard ends for wide panels</li>
                  <li>Quarter-sawn lumber moves ~50% less than flat-sawn</li>
                  <li>Indoor furniture: expect 6-8% MC, outdoor: 12-15% MC</li>
                  <li>Movement occurs primarily across the grain, not lengthwise</li>
                </ul>
              </AlertDescription>
            </Alert>
          </div>
        )}

        <div className="rounded-lg bg-muted p-4 text-sm">
          <p className="font-medium">Typical Moisture Content Ranges:</p>
          <ul className="mt-2 space-y-1 text-muted-foreground">
            <li>• Shop-dried lumber: 6-8%</li>
            <li>• Indoor heated environment: 6-8%</li>
            <li>• Indoor unheated: 10-12%</li>
            <li>• Outdoor covered: 12-15%</li>
            <li>• Outdoor uncovered: 15-20%</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  )
}
