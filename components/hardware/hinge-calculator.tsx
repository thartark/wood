"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { DoorOpen } from "lucide-react"

export function HingeCalculator() {
  const [doorHeight, setDoorHeight] = useState<string>("30")
  const [doorWidth, setDoorWidth] = useState<string>("18")
  const [doorType, setDoorType] = useState<string>("overlay")
  const [material, setMaterial] = useState<string>("plywood")

  const calculateHinges = () => {
    const height = Number.parseFloat(doorHeight)
    const width = Number.parseFloat(doorWidth)

    if (!height || !width) return null

    // Determine number of hinges based on height and weight
    let hingeCount = 2
    if (height > 40 && height <= 60) {
      hingeCount = 3
    } else if (height > 60) {
      hingeCount = 4
    }

    // Calculate hinge placement
    const placements: { position: number; fromTop: string; fromBottom: string }[] = []

    if (hingeCount === 2) {
      // Standard 2-hinge placement
      placements.push(
        { position: 1, fromTop: '3"', fromBottom: `${(height - 3).toFixed(1)}"` },
        { position: 2, fromTop: `${(height - 3).toFixed(1)}"`, fromBottom: '3"' },
      )
    } else if (hingeCount === 3) {
      // 3-hinge placement
      const middle = height / 2
      placements.push(
        { position: 1, fromTop: '3"', fromBottom: `${(height - 3).toFixed(1)}"` },
        { position: 2, fromTop: `${middle.toFixed(1)}"`, fromBottom: `${middle.toFixed(1)}"` },
        { position: 3, fromTop: `${(height - 3).toFixed(1)}"`, fromBottom: '3"' },
      )
    } else if (hingeCount === 4) {
      // 4-hinge placement
      const spacing = (height - 6) / 3
      placements.push(
        { position: 1, fromTop: '3"', fromBottom: `${(height - 3).toFixed(1)}"` },
        { position: 2, fromTop: `${(3 + spacing).toFixed(1)}"`, fromBottom: `${(height - 3 - spacing).toFixed(1)}"` },
        {
          position: 3,
          fromTop: `${(3 + spacing * 2).toFixed(1)}"`,
          fromBottom: `${(height - 3 - spacing * 2).toFixed(1)}"`,
        },
        { position: 4, fromTop: `${(height - 3).toFixed(1)}"`, fromBottom: '3"' },
      )
    }

    // Recommend hinge type based on door type
    let hingeType = ""
    let drillingDepth = ""

    if (doorType === "overlay") {
      hingeType = "European Cup Hinge (105° or 110°)"
      drillingDepth = "35mm cup hole, 12-13mm deep"
    } else if (doorType === "inset") {
      hingeType = "Butt Hinge or Inset Cup Hinge"
      drillingDepth = "Mortise into door edge"
    } else {
      hingeType = "Partial Overlay Cup Hinge"
      drillingDepth = "35mm cup hole, 12-13mm deep"
    }

    return {
      hingeCount,
      placements,
      hingeType,
      drillingDepth,
      doorType,
    }
  }

  const result = calculateHinges()

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <DoorOpen className="h-5 w-5" />
          Cabinet Door Hinge Calculator
        </CardTitle>
        <CardDescription>Calculate number of hinges needed and placement locations</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="doorHeight">Door Height (inches)</Label>
            <Input
              id="doorHeight"
              type="number"
              step="0.125"
              value={doorHeight}
              onChange={(e) => setDoorHeight(e.target.value)}
              placeholder="e.g., 30"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="doorWidth">Door Width (inches)</Label>
            <Input
              id="doorWidth"
              type="number"
              step="0.125"
              value={doorWidth}
              onChange={(e) => setDoorWidth(e.target.value)}
              placeholder="e.g., 18"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="doorType">Door Type</Label>
            <Select value={doorType} onValueChange={setDoorType}>
              <SelectTrigger id="doorType">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="overlay">Full Overlay</SelectItem>
                <SelectItem value="partial">Partial Overlay</SelectItem>
                <SelectItem value="inset">Inset</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="material">Door Material</Label>
            <Select value={material} onValueChange={setMaterial}>
              <SelectTrigger id="material">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="plywood">Plywood</SelectItem>
                <SelectItem value="mdf">MDF</SelectItem>
                <SelectItem value="solid">Solid Wood</SelectItem>
                <SelectItem value="glass">Glass Insert</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {result && (
          <div className="space-y-4">
            <div className="grid gap-4 rounded-lg bg-muted p-4 sm:grid-cols-2">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Hinges Needed</p>
                <p className="text-2xl font-bold">{result.hingeCount}</p>
                <p className="text-xs text-muted-foreground">Per door</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Recommended Type</p>
                <p className="text-sm font-bold leading-tight">{result.hingeType}</p>
              </div>
            </div>

            <div className="rounded-lg border border-border bg-card p-4">
              <h3 className="mb-3 font-semibold">Hinge Placement</h3>
              <div className="space-y-3">
                {result.placements.map((p) => (
                  <div key={p.position} className="flex items-center justify-between rounded bg-muted/50 p-3">
                    <span className="font-medium">Hinge {p.position}</span>
                    <div className="text-right text-sm">
                      <div className="text-muted-foreground">{p.fromTop} from top</div>
                      <div className="text-xs text-muted-foreground">({p.fromBottom} from bottom)</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-lg border border-border bg-card p-4">
              <h3 className="mb-2 font-semibold">Installation Details</h3>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>• Drilling requirement: {result.drillingDepth}</li>
                <li>• Use a 35mm Forstner bit for European hinges</li>
                <li>• Mark centerlines carefully before drilling</li>
                <li>• Maintain consistent edge distance (typically 3-4mm)</li>
                {result.doorType === "overlay" && <li>• Standard overlay: door covers frame by 3/4"</li>}
                {result.doorType === "inset" && <li>• Inset: door sits flush inside frame opening</li>}
                {result.doorType === "partial" && <li>• Partial overlay: door partially covers frame</li>}
                <li>• Test fit before mounting all screws</li>
                <li>• Adjust for proper reveal and alignment</li>
              </ul>
            </div>

            <div className="rounded-lg border border-amber-500/20 bg-amber-500/10 p-4">
              <h4 className="mb-2 font-semibold text-amber-700 dark:text-amber-400">Pro Tips</h4>
              <ul className="space-y-1 text-sm text-amber-700 dark:text-amber-400">
                <li>• Always buy extra hinges for mistakes</li>
                <li>• Soft-close hinges recommended for quality feel</li>
                <li>• Glass doors need specialized glass hinges</li>
                <li>• Heavy solid wood doors may need additional support</li>
              </ul>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
