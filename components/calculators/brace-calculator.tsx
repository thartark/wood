"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Triangle } from "lucide-react"

export function BraceCalculator() {
  const [frameHeight, setFrameHeight] = useState<string>("48")
  const [frameWidth, setFrameWidth] = useState<string>("36")
  const [verticalRise, setVerticalRise] = useState<string>("24")
  const [horizontalRun, setHorizontalRun] = useState<string>("18")

  const calculateDiagonal = () => {
    const height = Number.parseFloat(frameHeight)
    const width = Number.parseFloat(frameWidth)

    if (!height || !width) return null

    // Diagonal length
    const braceLength = Math.sqrt(height * height + width * width)

    // Angle from horizontal
    const angle = Math.atan(height / width) * (180 / Math.PI)

    // Cutting angles at each end
    const topAngle = 90 - angle
    const bottomAngle = angle

    return {
      braceLength,
      angle,
      topAngle,
      bottomAngle,
    }
  }

  const calculateKneeBrace = () => {
    const rise = Number.parseFloat(verticalRise)
    const run = Number.parseFloat(horizontalRun)

    if (!rise || !run) return null

    // Hypotenuse (brace length)
    const braceLength = Math.sqrt(rise * rise + run * run)

    // Angle from horizontal
    const angle = Math.atan(rise / run) * (180 / Math.PI)

    // Compound angles for joining post and beam
    const postAngle = angle
    const beamAngle = 90 - angle

    return {
      braceLength,
      angle,
      postAngle,
      beamAngle,
      rise,
      run,
    }
  }

  const diagonal = calculateDiagonal()
  const knee = calculateKneeBrace()

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Triangle className="h-5 w-5" />
          Brace & Support Calculator
        </CardTitle>
        <CardDescription>Calculate brace lengths and angles for structural support</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="diagonal">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="diagonal">Diagonal/X-Brace</TabsTrigger>
            <TabsTrigger value="knee">Knee Brace</TabsTrigger>
          </TabsList>

          <TabsContent value="diagonal" className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="frameHeight">Frame Height (inches)</Label>
                <Input
                  id="frameHeight"
                  type="number"
                  step="0.125"
                  value={frameHeight}
                  onChange={(e) => setFrameHeight(e.target.value)}
                  placeholder="e.g., 48"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="frameWidth">Frame Width (inches)</Label>
                <Input
                  id="frameWidth"
                  type="number"
                  step="0.125"
                  value={frameWidth}
                  onChange={(e) => setFrameWidth(e.target.value)}
                  placeholder="e.g., 36"
                />
              </div>
            </div>

            {diagonal && (
              <div className="space-y-4">
                <div className="grid gap-4 rounded-lg bg-muted p-4 sm:grid-cols-2">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Brace Length</p>
                    <p className="text-2xl font-bold">{diagonal.braceLength.toFixed(3)}"</p>
                    <p className="text-xs text-muted-foreground">({(diagonal.braceLength / 12).toFixed(2)} feet)</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Brace Angle</p>
                    <p className="text-2xl font-bold">{diagonal.angle.toFixed(2)}°</p>
                    <p className="text-xs text-muted-foreground">From horizontal</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Top Cut Angle</p>
                    <p className="text-2xl font-bold">{diagonal.topAngle.toFixed(2)}°</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Bottom Cut Angle</p>
                    <p className="text-2xl font-bold">{diagonal.bottomAngle.toFixed(2)}°</p>
                  </div>
                </div>

                <div className="rounded-lg border border-border bg-card p-4">
                  <h3 className="mb-2 font-semibold">Usage Instructions</h3>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li>• Cut brace to {diagonal.braceLength.toFixed(2)}" total length</li>
                    <li>• Top end: cut at {diagonal.topAngle.toFixed(1)}°</li>
                    <li>• Bottom end: cut at {diagonal.bottomAngle.toFixed(1)}°</li>
                    <li>• For X-brace: make two identical pieces</li>
                    <li>• Center crossing point for maximum strength</li>
                    <li>• Use pocket screws or lap joints at intersection</li>
                  </ul>
                </div>
              </div>
            )}
          </TabsContent>

          <TabsContent value="knee" className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="verticalRise">Vertical Rise (inches)</Label>
                <Input
                  id="verticalRise"
                  type="number"
                  step="0.125"
                  value={verticalRise}
                  onChange={(e) => setVerticalRise(e.target.value)}
                  placeholder="e.g., 24"
                />
                <p className="text-xs text-muted-foreground">Height along post</p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="horizontalRun">Horizontal Run (inches)</Label>
                <Input
                  id="horizontalRun"
                  type="number"
                  step="0.125"
                  value={horizontalRun}
                  onChange={(e) => setHorizontalRun(e.target.value)}
                  placeholder="e.g., 18"
                />
                <p className="text-xs text-muted-foreground">Length along beam</p>
              </div>
            </div>

            {knee && (
              <div className="space-y-4">
                <div className="grid gap-4 rounded-lg bg-muted p-4 sm:grid-cols-2">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Brace Length</p>
                    <p className="text-2xl font-bold">{knee.braceLength.toFixed(3)}"</p>
                    <p className="text-xs text-muted-foreground">({(knee.braceLength / 12).toFixed(2)} feet)</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Brace Angle</p>
                    <p className="text-2xl font-bold">{knee.angle.toFixed(2)}°</p>
                    <p className="text-xs text-muted-foreground">From horizontal</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Post Cut Angle</p>
                    <p className="text-2xl font-bold">{knee.postAngle.toFixed(2)}°</p>
                    <p className="text-xs text-muted-foreground">Where brace meets post</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Beam Cut Angle</p>
                    <p className="text-2xl font-bold">{knee.beamAngle.toFixed(2)}°</p>
                    <p className="text-xs text-muted-foreground">Where brace meets beam</p>
                  </div>
                </div>

                <div className="rounded-lg border border-border bg-card p-4">
                  <h3 className="mb-2 font-semibold">Installation Guide</h3>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li>• Total brace length: {knee.braceLength.toFixed(2)}"</li>
                    <li>• Post connection: {knee.rise.toFixed(2)}" up from bottom</li>
                    <li>• Beam connection: {knee.run.toFixed(2)}" out from post</li>
                    <li>• Cut angle at post: {knee.postAngle.toFixed(1)}°</li>
                    <li>• Cut angle at beam: {knee.beamAngle.toFixed(1)}°</li>
                    <li>• Use timber screws or bolts for structural connections</li>
                    <li>• Common for porch posts, deck supports, pergolas</li>
                  </ul>
                </div>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
