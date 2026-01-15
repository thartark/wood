"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"

export function LaborEstimator() {
  const [boardFeet, setBoardFeet] = useState("50")
  const [squareFeet, setSquareFeet] = useState("20")
  const [linearFeet, setLinearFeet] = useState("50")
  const [skillLevel, setSkillLevel] = useState<"beginner" | "intermediate" | "advanced">("intermediate")
  const [complexity, setComplexity] = useState([50])

  const calculateLabor = () => {
    const bf = Number.parseFloat(boardFeet) || 0
    const sf = Number.parseFloat(squareFeet) || 0
    const lf = Number.parseFloat(linearFeet) || 0
    const complexityFactor = complexity[0] / 50 // 0.5 to 2x

    const skillMultipliers = { beginner: 2.5, intermediate: 1.5, advanced: 1.0 }
    const skillMultiplier = skillMultipliers[skillLevel]

    // Estimates based on typical operations
    const millingTime = (bf / 10) * skillMultiplier * complexityFactor // 10 BF per hour
    const tableSawTime = (bf / 15) * skillMultiplier
    const sandingTime = (sf / 5) * skillMultiplier // 5 sq ft per hour
    const routerTime = (lf / 20) * skillMultiplier // 20 linear ft per hour
    const assemblyTime = (bf / 20) * skillMultiplier * complexityFactor
    const finishingTime = (sf / 10) * 3 // 3 coats, 10 sq ft per hour per coat

    const totalHours = millingTime + tableSawTime + sandingTime + routerTime + assemblyTime + finishingTime

    return {
      milling: millingTime.toFixed(1),
      tableSaw: tableSawTime.toFixed(1),
      sanding: sandingTime.toFixed(1),
      router: routerTime.toFixed(1),
      assembly: assemblyTime.toFixed(1),
      finishing: finishingTime.toFixed(1),
      total: totalHours.toFixed(1),
    }
  }

  const estimates = calculateLabor()

  return (
    <Card>
      <CardHeader>
        <CardTitle>Labor Time Estimator</CardTitle>
        <CardDescription>Estimate time required for different project operations</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid gap-4 md:grid-cols-3">
          <div className="space-y-2">
            <Label htmlFor="board-feet-labor">Board Feet to Process</Label>
            <Input
              id="board-feet-labor"
              type="number"
              value={boardFeet}
              onChange={(e) => setBoardFeet(e.target.value)}
              step="1"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="square-feet">Surface Area to Finish (sq ft)</Label>
            <Input
              id="square-feet"
              type="number"
              value={squareFeet}
              onChange={(e) => setSquareFeet(e.target.value)}
              step="1"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="linear-feet">Linear Feet of Profiles</Label>
            <Input
              id="linear-feet"
              type="number"
              value={linearFeet}
              onChange={(e) => setLinearFeet(e.target.value)}
              step="1"
            />
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="skill">Your Skill Level</Label>
            <Select value={skillLevel} onValueChange={(value: any) => setSkillLevel(value)}>
              <SelectTrigger id="skill">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="beginner">Beginner (2.5x time)</SelectItem>
                <SelectItem value="intermediate">Intermediate (1.5x time)</SelectItem>
                <SelectItem value="advanced">Advanced (1x time)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Project Complexity: {complexity[0]}%</Label>
            <Slider value={complexity} onValueChange={setComplexity} min={25} max={100} step={5} />
            <p className="text-xs text-muted-foreground">
              Simple joints and construction to complex joinery and intricate details
            </p>
          </div>
        </div>

        <div className="space-y-4 rounded-lg border bg-muted/50 p-4">
          <h3 className="font-semibold">Estimated Time Breakdown</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Milling & Preparation</span>
              <span className="font-semibold">{estimates.milling} hours</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Table Saw Cuts</span>
              <span className="font-semibold">{estimates.tableSaw} hours</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Sanding</span>
              <span className="font-semibold">{estimates.sanding} hours</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Router & Profiles</span>
              <span className="font-semibold">{estimates.router} hours</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Assembly</span>
              <span className="font-semibold">{estimates.assembly} hours</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Finishing (3 coats)</span>
              <span className="font-semibold">{estimates.finishing} hours</span>
            </div>
            <div className="flex items-center justify-between border-t pt-3">
              <span className="font-semibold">Total Estimated Time</span>
              <span className="text-2xl font-bold text-primary">{estimates.total} hours</span>
            </div>
          </div>
        </div>

        <div className="rounded border border-blue-200 bg-blue-50 p-3 text-sm dark:border-blue-900 dark:bg-blue-950">
          <p className="font-medium">Note</p>
          <p className="text-muted-foreground">
            These are rough estimates. Actual time varies based on tools, shop setup, and experience. Add 20-30% buffer
            for complex projects.
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
