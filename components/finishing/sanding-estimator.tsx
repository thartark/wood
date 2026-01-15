"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Disc } from "lucide-react"

export function SandingEstimator() {
  const [surfaceArea, setSurfaceArea] = useState<string>("100")
  const [woodType, setWoodType] = useState<string>("hardwood")
  const [startGrit, setStartGrit] = useState<string>("80")
  const [sandingMethod, setSandingMethod] = useState<string>("orbital")

  const calculateSanding = () => {
    const area = Number.parseFloat(surfaceArea)

    if (!area) return null

    // Coverage per sheet/disc (sq ft) - varies by method and grit
    const coverage: Record<string, Record<string, number>> = {
      orbital: {
        coarse: 25,
        medium: 35,
        fine: 50,
      },
      belt: {
        coarse: 40,
        medium: 60,
        fine: 80,
      },
      hand: {
        coarse: 15,
        medium: 20,
        fine: 30,
      },
    }

    // Determine grit progression based on starting grit
    const grits: Record<string, { name: string; grits: string[] }[]> = {
      "60": [
        { name: "Coarse (60)", grits: ["60"] },
        { name: "Medium (80)", grits: ["80"] },
        { name: "Medium (120)", grits: ["120"] },
        { name: "Fine (150)", grits: ["150"] },
        { name: "Fine (220)", grits: ["220"] },
      ],
      "80": [
        { name: "Medium (80)", grits: ["80"] },
        { name: "Medium (120)", grits: ["120"] },
        { name: "Fine (150)", grits: ["150"] },
        { name: "Fine (220)", grits: ["220"] },
      ],
      "120": [
        { name: "Medium (120)", grits: ["120"] },
        { name: "Fine (150)", grits: ["150"] },
        { name: "Fine (220)", grits: ["220"] },
      ],
      "150": [
        { name: "Fine (150)", grits: ["150"] },
        { name: "Fine (220)", grits: ["220"] },
      ],
    }

    const progression = grits[startGrit]

    // Calculate sheets needed for each grit
    const estimates = progression.map((step) => {
      let category = "fine"
      const gritNum = Number.parseInt(step.grits[0])
      if (gritNum < 100) category = "coarse"
      else if (gritNum < 180) category = "medium"

      const coverageRate = coverage[sandingMethod][category]
      const sheets = Math.ceil(area / coverageRate)

      return {
        grit: step.name,
        sheets,
        coverageRate,
      }
    })

    const totalSheets = estimates.reduce((sum, e) => sum + e.sheets, 0)

    return {
      estimates,
      totalSheets,
    }
  }

  const result = calculateSanding()

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Disc className="h-5 w-5" />
          Sanding Materials Calculator
        </CardTitle>
        <CardDescription>Estimate sandpaper needed for your project</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="surfaceArea">Surface Area (sq ft)</Label>
            <Input
              id="surfaceArea"
              type="number"
              step="0.1"
              value={surfaceArea}
              onChange={(e) => setSurfaceArea(e.target.value)}
              placeholder="e.g., 100"
            />
            <p className="text-xs text-muted-foreground">Total area to sand</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="woodType">Wood Type</Label>
            <Select value={woodType} onValueChange={setWoodType}>
              <SelectTrigger id="woodType">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="softwood">Softwood (pine, cedar)</SelectItem>
                <SelectItem value="hardwood">Hardwood (oak, maple)</SelectItem>
                <SelectItem value="plywood">Plywood/MDF</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="startGrit">Starting Grit</Label>
            <Select value={startGrit} onValueChange={setStartGrit}>
              <SelectTrigger id="startGrit">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="60">60 (heavy material removal)</SelectItem>
                <SelectItem value="80">80 (moderate leveling)</SelectItem>
                <SelectItem value="120">120 (light smoothing)</SelectItem>
                <SelectItem value="150">150 (pre-finish prep)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="sandingMethod">Sanding Method</Label>
            <Select value={sandingMethod} onValueChange={setSandingMethod}>
              <SelectTrigger id="sandingMethod">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="orbital">Random Orbital Sander</SelectItem>
                <SelectItem value="belt">Belt Sander</SelectItem>
                <SelectItem value="hand">Hand Sanding</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {result && (
          <div className="space-y-4">
            <div className="rounded-lg bg-muted p-4">
              <div className="mb-2 flex items-center justify-between">
                <p className="text-sm font-medium text-muted-foreground">Total Sheets/Discs Needed</p>
                <p className="text-3xl font-bold">{result.totalSheets}</p>
              </div>
              <p className="text-xs text-muted-foreground">Across all grits in progression</p>
            </div>

            <div className="rounded-lg border border-border bg-card p-4">
              <h3 className="mb-3 font-semibold">Grit Progression</h3>
              <div className="space-y-2">
                {result.estimates.map((est, i) => (
                  <div key={i} className="flex items-center justify-between rounded bg-muted/50 p-3">
                    <div>
                      <span className="font-medium">{est.grit}</span>
                      <p className="text-xs text-muted-foreground">{est.coverageRate} sq ft per sheet</p>
                    </div>
                    <span className="text-lg font-bold">{est.sheets} sheets</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-lg border border-border bg-card p-4">
              <h3 className="mb-2 font-semibold">Sanding Guidelines</h3>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>• Always sand with the grain for final passes</li>
                <li>• Don't skip grits - each step removes previous scratches</li>
                <li>• Change paper when it stops cutting efficiently</li>
                <li>• Use dust collection to extend paper life</li>
                <li>• Keep sander moving to avoid dish marks</li>
                <li>• Inspect surface between grits under raking light</li>
                {woodType === "softwood" && <li>• Softwood sands faster but dents easier</li>}
                {woodType === "hardwood" && <li>• Hardwood requires patience and sharp paper</li>}
              </ul>
            </div>

            <div className="rounded-lg border border-amber-500/20 bg-amber-500/10 p-4">
              <h4 className="mb-2 font-semibold text-amber-700 dark:text-amber-400">Common Grit Uses</h4>
              <ul className="space-y-1 text-sm text-amber-700 dark:text-amber-400">
                <li>• 60-80: Initial leveling, paint removal, heavy stock removal</li>
                <li>• 100-120: General smoothing, removing mill marks</li>
                <li>• 150-180: Pre-finish prep, smoothing between finish coats</li>
                <li>• 220-320: Final smoothing, between finish coats</li>
                <li>• 400+: Wet sanding finish coats for glass-smooth results</li>
              </ul>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
