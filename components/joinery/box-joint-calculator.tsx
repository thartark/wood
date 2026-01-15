"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Info } from "lucide-react"

export function BoxJointCalculator() {
  const [boardWidth, setBoardWidth] = useState("10")
  const [boardThickness, setBoardThickness] = useState("0.5")
  const [fingerWidth, setFingerWidth] = useState("0.5")

  const width = Number.parseFloat(boardWidth) || 0
  const thickness = Number.parseFloat(boardThickness) || 0
  const finger = Number.parseFloat(fingerWidth) || 0

  // Calculate box joint layout
  const numberOfFingers = Math.floor(width / finger)
  const numberOfGaps = numberOfFingers - 1
  const totalCalculated = numberOfFingers * finger
  const remainder = width - totalCalculated
  const adjustedFingerWidth = finger + remainder / numberOfFingers
  const socketDepth = thickness + 0.015 // Slightly deeper for clean fit

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Box Joint Calculator</CardTitle>
          <CardDescription>Calculate finger spacing and dimensions for box joints (finger joints)</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-3">
            <div className="space-y-2">
              <Label htmlFor="box-board-width">Board Width (inches)</Label>
              <Input
                id="box-board-width"
                type="number"
                value={boardWidth}
                onChange={(e) => setBoardWidth(e.target.value)}
                step="0.125"
                min="0"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="box-board-thickness">Board Thickness (inches)</Label>
              <Input
                id="box-board-thickness"
                type="number"
                value={boardThickness}
                onChange={(e) => setBoardThickness(e.target.value)}
                step="0.125"
                min="0"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="finger-width">Desired Finger Width (inches)</Label>
              <Input
                id="finger-width"
                type="number"
                value={fingerWidth}
                onChange={(e) => setFingerWidth(e.target.value)}
                step="0.125"
                min="0"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {width > 0 && thickness > 0 && finger > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Box Joint Layout</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-3">
              <div className="rounded-lg border bg-muted/50 p-4">
                <div className="text-sm text-muted-foreground">Number of Fingers</div>
                <div className="text-2xl font-bold text-foreground">{numberOfFingers}</div>
                <div className="mt-1 text-xs text-muted-foreground">Per board edge</div>
              </div>

              <div className="rounded-lg border bg-muted/50 p-4">
                <div className="text-sm text-muted-foreground">Adjusted Finger Width</div>
                <div className="text-2xl font-bold text-foreground">{adjustedFingerWidth.toFixed(3)}"</div>
                <div className="mt-1 text-xs text-muted-foreground">For even spacing</div>
              </div>

              <div className="rounded-lg border bg-muted/50 p-4">
                <div className="text-sm text-muted-foreground">Socket Depth</div>
                <div className="text-2xl font-bold text-foreground">{socketDepth.toFixed(3)}"</div>
                <div className="mt-1 text-xs text-muted-foreground">Blade depth setting</div>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <div className="mb-2 text-sm font-medium">Dimensions</div>
                <div className="space-y-2 rounded-lg border p-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Finger Width:</span>
                    <span className="font-medium">{adjustedFingerWidth.toFixed(3)}"</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Gap Width:</span>
                    <span className="font-medium">{adjustedFingerWidth.toFixed(3)}"</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Socket Depth:</span>
                    <span className="font-medium">{socketDepth.toFixed(3)}"</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Total Span:</span>
                    <span className="font-medium">{width.toFixed(3)}"</span>
                  </div>
                </div>
              </div>

              <div>
                <div className="mb-2 text-sm font-medium">Cut Pattern</div>
                <div className="space-y-2 rounded-lg border p-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">First Piece Starts:</span>
                    <span className="font-medium">Finger</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Second Piece Starts:</span>
                    <span className="font-medium">Gap</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Pattern:</span>
                    <span className="font-medium">Alternating</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Number of Gaps:</span>
                    <span className="font-medium">{numberOfGaps}</span>
                  </div>
                </div>
              </div>
            </div>

            <Alert>
              <Info className="h-4 w-4" />
              <AlertDescription>
                <div className="space-y-2 text-sm">
                  <p className="font-medium">Setup Tips:</p>
                  <ul className="list-disc space-y-1 pl-5">
                    <li>Use a box joint jig or dado stack on table saw</li>
                    <li>Dado width should equal finger width ({adjustedFingerWidth.toFixed(3)}")</li>
                    <li>Set blade height to {socketDepth.toFixed(3)}" (board thickness + 0.015")</li>
                    <li>Index pin should be same width as fingers ({adjustedFingerWidth.toFixed(3)}")</li>
                    <li>Test fit with scrap wood before cutting final pieces</li>
                    <li>First board starts with finger, second board starts with gap</li>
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
