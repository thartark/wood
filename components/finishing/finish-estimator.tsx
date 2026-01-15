"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Paintbrush } from "lucide-react"

export function FinishEstimator() {
  const [surfaceArea, setSurfaceArea] = useState<string>("100")
  const [woodSpecies, setWoodSpecies] = useState<string>("oak")
  const [finishType, setFinishType] = useState<string>("polyurethane")
  const [applicationMethod, setApplicationMethod] = useState<string>("brush")
  const [coats, setCoats] = useState<string>("3")

  const calculateFinish = () => {
    const area = Number.parseFloat(surfaceArea)
    const numCoats = Number.parseInt(coats)

    if (!area || !numCoats) return null

    // Coverage rates (sq ft per quart)
    const coverageRates: Record<string, Record<string, number>> = {
      polyurethane: {
        brush: 125,
        spray: 80,
        wipe: 150,
      },
      stain: {
        brush: 150,
        spray: 100,
        wipe: 200,
      },
      lacquer: {
        brush: 100,
        spray: 60,
        wipe: 120,
      },
      oil: {
        brush: 200,
        spray: 120,
        wipe: 250,
      },
    }

    // Absorbency multipliers by wood species
    const absorbency: Record<string, number> = {
      pine: 1.3,
      cedar: 1.25,
      oak: 1.0,
      maple: 0.9,
      cherry: 0.95,
      walnut: 1.0,
    }

    const baseRate = coverageRates[finishType][applicationMethod]
    const speciesMultiplier = absorbency[woodSpecies]

    // Adjusted coverage rate
    const adjustedRate = baseRate / speciesMultiplier

    // Total area to cover (area × coats)
    const totalArea = area * numCoats

    // Quarts needed
    const quartsNeeded = totalArea / adjustedRate

    // Convert to common container sizes
    const pints = Math.ceil(quartsNeeded * 2)
    const quarts = Math.ceil(quartsNeeded)
    const gallons = Math.ceil(quartsNeeded / 4)

    // Waste factor based on application method
    const wasteFactor = applicationMethod === "spray" ? 1.4 : 1.15
    const quartsWithWaste = quartsNeeded * wasteFactor

    return {
      quartsNeeded: quartsNeeded.toFixed(2),
      quartsWithWaste: quartsWithWaste.toFixed(2),
      pints,
      quarts,
      gallons,
      adjustedRate: adjustedRate.toFixed(0),
      wasteFactor,
    }
  }

  const result = calculateFinish()

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Paintbrush className="h-5 w-5" />
          Stain & Finish Calculator
        </CardTitle>
        <CardDescription>Estimate quantities of stain, polyurethane, and other finishes</CardDescription>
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
            <p className="text-xs text-muted-foreground">Total area to be finished</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="woodSpecies">Wood Species</Label>
            <Select value={woodSpecies} onValueChange={setWoodSpecies}>
              <SelectTrigger id="woodSpecies">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="pine">Pine (high absorbency)</SelectItem>
                <SelectItem value="cedar">Cedar (high absorbency)</SelectItem>
                <SelectItem value="oak">Oak (medium)</SelectItem>
                <SelectItem value="maple">Maple (low absorbency)</SelectItem>
                <SelectItem value="cherry">Cherry (medium-low)</SelectItem>
                <SelectItem value="walnut">Walnut (medium)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="finishType">Finish Type</Label>
            <Select value={finishType} onValueChange={setFinishType}>
              <SelectTrigger id="finishType">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="polyurethane">Polyurethane</SelectItem>
                <SelectItem value="stain">Stain</SelectItem>
                <SelectItem value="lacquer">Lacquer</SelectItem>
                <SelectItem value="oil">Oil (Tung, Danish, etc.)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="applicationMethod">Application Method</Label>
            <Select value={applicationMethod} onValueChange={setApplicationMethod}>
              <SelectTrigger id="applicationMethod">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="brush">Brush</SelectItem>
                <SelectItem value="wipe">Wipe-on</SelectItem>
                <SelectItem value="spray">Spray</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="coats">Number of Coats</Label>
            <Select value={coats} onValueChange={setCoats}>
              <SelectTrigger id="coats">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1">1 Coat</SelectItem>
                <SelectItem value="2">2 Coats</SelectItem>
                <SelectItem value="3">3 Coats</SelectItem>
                <SelectItem value="4">4 Coats</SelectItem>
                <SelectItem value="5">5 Coats</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {result && (
          <div className="space-y-4">
            <div className="grid gap-4 rounded-lg bg-muted p-4 sm:grid-cols-2">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Quarts Needed (theoretical)</p>
                <p className="text-2xl font-bold">{result.quartsNeeded}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">With Waste Factor</p>
                <p className="text-2xl font-bold">{result.quartsWithWaste} quarts</p>
                <p className="text-xs text-muted-foreground">
                  {((result.wasteFactor - 1) * 100).toFixed(0)}% waste added
                </p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Adjusted Coverage</p>
                <p className="text-2xl font-bold">{result.adjustedRate} sq ft</p>
                <p className="text-xs text-muted-foreground">Per quart</p>
              </div>
            </div>

            <div className="rounded-lg border border-border bg-card p-4">
              <h3 className="mb-3 font-semibold">Recommended Purchase</h3>
              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-between rounded bg-muted/50 p-3">
                  <span>Buy {result.pints} pints</span>
                  <span className="text-xs text-muted-foreground">(8 oz each)</span>
                </div>
                <div className="flex items-center justify-between rounded bg-muted/50 p-3">
                  <span>Or buy {result.quarts} quarts</span>
                  <span className="text-xs text-muted-foreground">(32 oz each)</span>
                </div>
                {result.gallons === 1 && (
                  <div className="flex items-center justify-between rounded bg-primary/10 p-3 font-semibold text-primary">
                    <span>Or buy {result.gallons} gallon</span>
                    <span className="text-xs">Best value!</span>
                  </div>
                )}
                {result.gallons > 1 && (
                  <div className="flex items-center justify-between rounded bg-muted/50 p-3">
                    <span>Or buy {result.gallons} gallons</span>
                    <span className="text-xs text-muted-foreground">(128 oz each)</span>
                  </div>
                )}
              </div>
            </div>

            <div className="rounded-lg border border-border bg-card p-4">
              <h3 className="mb-2 font-semibold">Application Tips</h3>
              <ul className="space-y-1 text-sm text-muted-foreground">
                {applicationMethod === "brush" && (
                  <>
                    <li>• Use quality natural bristle (for oil) or synthetic (for water-based)</li>
                    <li>• Apply thin, even coats</li>
                    <li>• Sand lightly between coats with 220-320 grit</li>
                    <li>• Allow adequate dry time between coats</li>
                  </>
                )}
                {applicationMethod === "spray" && (
                  <>
                    <li>• Spray in well-ventilated area or spray booth</li>
                    <li>• Multiple light coats better than one heavy coat</li>
                    <li>• Maintain 6-8" distance from surface</li>
                    <li>• Overlap passes by 50%</li>
                    <li>• Note: 30-40% material lost to overspray</li>
                  </>
                )}
                {applicationMethod === "wipe" && (
                  <>
                    <li>• Use lint-free cloth or foam applicator</li>
                    <li>• Apply in direction of grain</li>
                    <li>• Wipe off excess after 5-10 minutes</li>
                    <li>• Multiple thin coats for build-up</li>
                  </>
                )}
                <li>• Store leftover finish in airtight container</li>
                <li>• Check humidity and temperature recommendations</li>
              </ul>
            </div>

            <div className="rounded-lg border border-blue-500/20 bg-blue-500/10 p-4">
              <h4 className="mb-2 font-semibold text-blue-700 dark:text-blue-400">Drying Times</h4>
              <ul className="space-y-1 text-sm text-blue-700 dark:text-blue-400">
                {finishType === "polyurethane" && (
                  <>
                    <li>• Oil-based: 4-6 hours between coats, 24 hrs final cure</li>
                    <li>• Water-based: 2-3 hours between coats, 12 hrs final cure</li>
                  </>
                )}
                {finishType === "stain" && <li>• Most stains: 4-8 hours, topcoat after 24 hours</li>}
                {finishType === "lacquer" && <li>• Lacquer: 30-60 minutes between coats, fast cure</li>}
                {finishType === "oil" && <li>• Oil finishes: 8-12 hours minimum, recoat after 24 hrs</li>}
              </ul>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
