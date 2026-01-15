"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { AlertCircle, Ruler } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"

export function StairCalculator() {
  const [totalRise, setTotalRise] = useState<string>("108")
  const [totalRun, setTotalRun] = useState<string>("")
  const [desiredSteps, setDesiredSteps] = useState<string>("")

  const calculateStairs = () => {
    const rise = Number.parseFloat(totalRise)

    if (!rise || rise <= 0) return null

    // Calculate optimal number of steps (target 7-7.5" rise per code)
    const optimalSteps = Math.round(rise / 7.25)
    const steps = desiredSteps ? Number.parseInt(desiredSteps) : optimalSteps

    // Calculate actual rise per step
    const riserHeight = rise / steps

    // Calculate tread depth (ideal is 10-11")
    const treadDepth = totalRun ? Number.parseFloat(totalRun) / (steps - 1) : 10.5

    // Calculate stringer length (hypotenuse)
    const actualRun = treadDepth * (steps - 1)
    const stringerLength = Math.sqrt(rise * rise + actualRun * actualRun)

    // Calculate stringer angle
    const stringerAngle = Math.atan(rise / actualRun) * (180 / Math.PI)

    // Building code checks
    const riserOK = riserHeight >= 4 && riserHeight <= 7.75
    const treadOK = treadDepth >= 10

    return {
      steps,
      riserHeight,
      treadDepth,
      stringerLength,
      stringerAngle,
      actualRun,
      riserOK,
      treadOK,
      optimalSteps,
    }
  }

  const result = calculateStairs()

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Ruler className="h-5 w-5" />
          Stair Stringer Calculator
        </CardTitle>
        <CardDescription>Calculate stair dimensions and stringer angles (building code compliant)</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="space-y-2">
            <Label htmlFor="totalRise">Total Rise (inches)</Label>
            <Input
              id="totalRise"
              type="number"
              step="0.125"
              value={totalRise}
              onChange={(e) => setTotalRise(e.target.value)}
              placeholder="e.g., 108"
            />
            <p className="text-xs text-muted-foreground">Floor to floor height</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="totalRun">Total Run (inches) - Optional</Label>
            <Input
              id="totalRun"
              type="number"
              step="0.125"
              value={totalRun}
              onChange={(e) => setTotalRun(e.target.value)}
              placeholder="Auto: 10.5&quot; treads"
            />
            <p className="text-xs text-muted-foreground">Horizontal space available</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="desiredSteps">Number of Steps - Optional</Label>
            <Input
              id="desiredSteps"
              type="number"
              value={desiredSteps}
              onChange={(e) => setDesiredSteps(e.target.value)}
              placeholder={result ? `Auto: ${result.optimalSteps}` : ""}
            />
            <p className="text-xs text-muted-foreground">Leave blank for optimal</p>
          </div>
        </div>

        {result && (
          <div className="space-y-4">
            {(!result.riserOK || !result.treadOK) && (
              <Alert>
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>
                  {!result.riserOK && 'Riser height outside code limits (4"-7.75"). '}
                  {!result.treadOK && 'Tread depth below minimum (10"). '}
                  Adjust steps or dimensions.
                </AlertDescription>
              </Alert>
            )}

            <div className="grid gap-4 rounded-lg bg-muted p-4 sm:grid-cols-2">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Number of Steps</p>
                <p className="text-2xl font-bold">{result.steps}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Riser Height</p>
                <p className="text-2xl font-bold">
                  {result.riserHeight.toFixed(3)}"{result.riserOK ? " ✓" : " ⚠️"}
                </p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Tread Depth</p>
                <p className="text-2xl font-bold">
                  {result.treadDepth.toFixed(3)}"{result.treadOK ? " ✓" : " ⚠️"}
                </p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Run</p>
                <p className="text-2xl font-bold">{result.actualRun.toFixed(2)}"</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Stringer Length</p>
                <p className="text-2xl font-bold">{result.stringerLength.toFixed(2)}"</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Stringer Angle</p>
                <p className="text-2xl font-bold">{result.stringerAngle.toFixed(2)}°</p>
              </div>
            </div>

            <div className="rounded-lg border border-border bg-card p-4">
              <h3 className="mb-2 font-semibold">Cutting Instructions</h3>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>• Cut stringer at {result.stringerAngle.toFixed(1)}° angle</li>
                <li>• Mark {result.steps} steps along stringer</li>
                <li>• Each riser: {result.riserHeight.toFixed(3)}" vertical</li>
                <li>• Each tread: {result.treadDepth.toFixed(3)}" horizontal</li>
                <li>• Add 1-1.5" nosing overhang (optional)</li>
                <li>• Minimum 3 stringers recommended for safety</li>
              </ul>
            </div>

            <div className="rounded-lg border border-amber-500/20 bg-amber-500/10 p-4">
              <h4 className="mb-2 flex items-center gap-2 font-semibold text-amber-700 dark:text-amber-400">
                <AlertCircle className="h-4 w-4" />
                Building Code Requirements
              </h4>
              <ul className="space-y-1 text-sm text-amber-700 dark:text-amber-400">
                <li>• Riser height: 4" - 7.75" (max variance 3/8")</li>
                <li>• Tread depth: minimum 10"</li>
                <li>• Stair width: minimum 36"</li>
                <li>• Headroom: minimum 80" vertical clearance</li>
                <li>• Handrail required for 4+ risers</li>
              </ul>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
