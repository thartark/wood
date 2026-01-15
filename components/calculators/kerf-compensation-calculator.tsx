"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function KerfCompensationCalculator() {
  const [bladeWidth, setBladeWidth] = useState("0.125")
  const [numberOfCuts, setNumberOfCuts] = useState("10")
  const [pieceLength, setPieceLength] = useState("24")

  const calculate = () => {
    const kerf = Number.parseFloat(bladeWidth) || 0.125
    const cuts = Number.parseInt(numberOfCuts) || 0
    const length = Number.parseFloat(pieceLength) || 0

    if (kerf <= 0 || cuts < 0 || length <= 0) {
      return null
    }

    const totalKerfLoss = kerf * cuts
    const adjustedLength = length + totalKerfLoss
    const percentageLoss = (totalKerfLoss / length) * 100

    return {
      totalKerfLoss: totalKerfLoss.toFixed(3),
      adjustedLength: adjustedLength.toFixed(3),
      percentageLoss: percentageLoss.toFixed(2),
      kerfPerCut: kerf.toFixed(3),
    }
  }

  const results = calculate()

  return (
    <Card>
      <CardHeader>
        <CardTitle>Kerf Compensation Calculator</CardTitle>
        <CardDescription>Account for material removed by saw blade in your cuts</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid gap-4 md:grid-cols-3">
          <div className="space-y-2">
            <Label htmlFor="blade-width">Blade Kerf (inches)</Label>
            <Input
              id="blade-width"
              type="number"
              value={bladeWidth}
              onChange={(e) => setBladeWidth(e.target.value)}
              step="0.001"
              min="0"
            />
            <p className="text-xs text-muted-foreground">Standard: 1/8" (0.125"). Thin kerf: 3/32" (0.094")</p>
          </div>
          <div className="space-y-2">
            <Label htmlFor="number-of-cuts">Number of Cuts</Label>
            <Input
              id="number-of-cuts"
              type="number"
              value={numberOfCuts}
              onChange={(e) => setNumberOfCuts(e.target.value)}
              step="1"
              min="0"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="piece-length">Desired Final Length (inches)</Label>
            <Input
              id="piece-length"
              type="number"
              value={pieceLength}
              onChange={(e) => setPieceLength(e.target.value)}
              step="0.125"
              min="0"
            />
          </div>
        </div>

        {results && (
          <div className="space-y-4 rounded-lg border bg-muted/50 p-4">
            <h3 className="font-semibold">Kerf Compensation Results</h3>
            <div className="grid gap-3 md:grid-cols-2">
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">Total Material Lost to Kerf</p>
                <p className="text-2xl font-bold">{results.totalKerfLoss}"</p>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">Starting Board Length Needed</p>
                <p className="text-2xl font-bold">{results.adjustedLength}"</p>
              </div>
            </div>

            <div className="rounded border border-blue-200 bg-blue-50 p-3 dark:border-blue-900 dark:bg-blue-950">
              <p className="text-sm font-medium">Material Loss</p>
              <p className="text-lg font-semibold">{results.percentageLoss}% of final length</p>
              <p className="text-xs text-muted-foreground">Each cut removes {results.kerfPerCut}" of material</p>
            </div>

            <div className="space-y-2 border-t pt-3">
              <h4 className="text-sm font-medium">Practical Applications</h4>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>• When cutting multiple identical pieces, add kerf to each piece length</li>
                <li>• For sheet goods layouts, add kerf width between each piece</li>
                <li>• Consider using thin-kerf blades for expensive materials</li>
                <li>• Track kerf loss in material cost calculations</li>
              </ul>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
