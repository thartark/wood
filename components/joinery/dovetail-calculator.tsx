"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Info } from "lucide-react"

export function DovetailCalculator() {
  const [boardWidth, setBoardWidth] = useState("10")
  const [boardThickness, setBoardThickness] = useState("0.75")
  const [dovetailType, setDovetailType] = useState("through")
  const [ratio, setRatio] = useState("1:8")

  const width = Number.parseFloat(boardWidth) || 0
  const thickness = Number.parseFloat(boardThickness) || 0
  const ratioValue = ratio === "1:6" ? 6 : ratio === "1:7" ? 7 : 8

  // Calculate dovetail layout
  const tailWidth = thickness * 1.5
  const numberOfTails = Math.floor(width / (tailWidth * 2))
  const pinWidth = tailWidth * 0.6
  const spacing = width / (numberOfTails * 2 + 1)
  const angle = Math.atan(1 / ratioValue) * (180 / Math.PI)

  // Adjust spacing for even distribution
  const adjustedTailWidth = spacing * 1.6
  const adjustedPinWidth = spacing * 0.4

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Dovetail Joint Calculator</CardTitle>
          <CardDescription>
            Calculate dovetail layout, angles, and spacing for hand-cut or router-made joints
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="board-width">Board Width (inches)</Label>
              <Input
                id="board-width"
                type="number"
                value={boardWidth}
                onChange={(e) => setBoardWidth(e.target.value)}
                step="0.125"
                min="0"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="board-thickness">Board Thickness (inches)</Label>
              <Input
                id="board-thickness"
                type="number"
                value={boardThickness}
                onChange={(e) => setBoardThickness(e.target.value)}
                step="0.125"
                min="0"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="dovetail-type">Dovetail Type</Label>
              <Select value={dovetailType} onValueChange={setDovetailType}>
                <SelectTrigger id="dovetail-type">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="through">Through Dovetail</SelectItem>
                  <SelectItem value="half-blind">Half-Blind Dovetail</SelectItem>
                  <SelectItem value="sliding">Sliding Dovetail</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="ratio">Dovetail Ratio</Label>
              <Select value={ratio} onValueChange={setRatio}>
                <SelectTrigger id="ratio">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1:6">1:6 (Hardwood - Steeper)</SelectItem>
                  <SelectItem value="1:7">1:7 (General Purpose)</SelectItem>
                  <SelectItem value="1:8">1:8 (Softwood - Gentler)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {width > 0 && thickness > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Dovetail Layout</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-3">
              <div className="rounded-lg border bg-muted/50 p-4">
                <div className="text-sm text-muted-foreground">Dovetail Angle</div>
                <div className="text-2xl font-bold text-foreground">{angle.toFixed(2)}°</div>
                <div className="mt-1 text-xs text-muted-foreground">Slope ratio {ratio}</div>
              </div>

              <div className="rounded-lg border bg-muted/50 p-4">
                <div className="text-sm text-muted-foreground">Number of Tails</div>
                <div className="text-2xl font-bold text-foreground">{numberOfTails}</div>
                <div className="mt-1 text-xs text-muted-foreground">Evenly spaced</div>
              </div>

              <div className="rounded-lg border bg-muted/50 p-4">
                <div className="text-sm text-muted-foreground">Number of Pins</div>
                <div className="text-2xl font-bold text-foreground">{numberOfTails + 1}</div>
                <div className="mt-1 text-xs text-muted-foreground">Including half pins</div>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <div className="mb-2 text-sm font-medium">Tail Dimensions</div>
                <div className="space-y-2 rounded-lg border p-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Narrow Width:</span>
                    <span className="font-medium">{(adjustedTailWidth * 0.6).toFixed(3)}"</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Wide Width:</span>
                    <span className="font-medium">{adjustedTailWidth.toFixed(3)}"</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Spacing:</span>
                    <span className="font-medium">{spacing.toFixed(3)}"</span>
                  </div>
                </div>
              </div>

              <div>
                <div className="mb-2 text-sm font-medium">Pin Dimensions</div>
                <div className="space-y-2 rounded-lg border p-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Pin Width:</span>
                    <span className="font-medium">{adjustedPinWidth.toFixed(3)}"</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Socket Depth:</span>
                    <span className="font-medium">{thickness.toFixed(3)}"</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Half-Pin Width:</span>
                    <span className="font-medium">{(adjustedPinWidth / 2).toFixed(3)}"</span>
                  </div>
                </div>
              </div>
            </div>

            <Alert>
              <Info className="h-4 w-4" />
              <AlertDescription>
                <div className="space-y-2 text-sm">
                  <p className="font-medium">Layout Tips:</p>
                  <ul className="list-disc space-y-1 pl-5">
                    <li>Mark tails first, then transfer to pins for hand-cut dovetails</li>
                    <li>
                      Use a {ratio} dovetail marker or bevel gauge set to {angle.toFixed(1)}°
                    </li>
                    <li>Leave tails slightly proud for flush trimming after assembly</li>
                    <li>
                      {dovetailType === "half-blind"
                        ? "Socket depth should be 2/3 of board thickness for half-blind joints"
                        : dovetailType === "sliding"
                          ? "Sliding dovetails typically use a 1:6 or 1:8 ratio for strength"
                          : "Through dovetails show on both sides - ensure clean layout"}
                    </li>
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
