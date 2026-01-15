"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Circle, Plus, Trash2 } from "lucide-react"

interface Ring {
  id: number
  diameter: number
  segments: number
}

interface RingResult extends Ring {
  segmentAngle: number
  miterAngle: number
  segmentWidth: number
  circumference: number
}

export function SegmentedTurningCalculator() {
  const [rings, setRings] = useState<Ring[]>([{ id: 1, diameter: 12, segments: 12 }])
  const [thickness, setThickness] = useState("0.75")
  const [results, setResults] = useState<RingResult[]>([])

  const addRing = () => {
    const newId = Math.max(...rings.map((r) => r.id), 0) + 1
    setRings([...rings, { id: newId, diameter: 12, segments: 12 }])
  }

  const removeRing = (id: number) => {
    if (rings.length > 1) {
      setRings(rings.filter((r) => r.id !== id))
    }
  }

  const updateRing = (id: number, field: "diameter" | "segments", value: number) => {
    setRings(rings.map((r) => (r.id === id ? { ...r, [field]: value } : r)))
  }

  const calculateRings = () => {
    const t = Number.parseFloat(thickness)
    const calculatedResults: RingResult[] = rings.map((ring) => {
      const d = ring.diameter
      const n = ring.segments

      // Calculate segment angle
      const segmentAngle = 360 / n

      // Calculate miter angle (half of segment angle)
      const miterAngle = segmentAngle / 2

      // Calculate circumference
      const circumference = Math.PI * d

      // Calculate segment width (chord length)
      // Using chord formula: c = 2r * sin(θ/2)
      const radius = d / 2
      const segmentWidth = 2 * radius * Math.sin((segmentAngle * Math.PI) / 360)

      return {
        ...ring,
        segmentAngle,
        miterAngle,
        segmentWidth,
        circumference,
      }
    })

    setResults(calculatedResults)
  }

  const reset = () => {
    setRings([{ id: 1, diameter: 12, segments: 12 }])
    setThickness("0.75")
    setResults([])
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Circle className="h-5 w-5" />
          Segmented Turning Calculator
        </CardTitle>
        <CardDescription>
          Calculate dimensions for segmented bowls, vessels, and columns with multiple rings
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="board-thickness">Board Thickness</Label>
          <div className="flex gap-2">
            <Input
              id="board-thickness"
              type="number"
              step="0.125"
              placeholder="e.g., 0.75"
              value={thickness}
              onChange={(e) => setThickness(e.target.value)}
            />
            <span className="flex items-center text-sm text-muted-foreground">in</span>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <Label>Rings</Label>
            <Button onClick={addRing} size="sm" variant="outline">
              <Plus className="mr-1 h-4 w-4" />
              Add Ring
            </Button>
          </div>

          <div className="space-y-3">
            {rings.map((ring, index) => (
              <div key={ring.id} className="flex items-center gap-3 rounded-lg border p-3">
                <Badge variant="secondary" className="shrink-0">
                  #{index + 1}
                </Badge>
                <div className="flex flex-1 gap-3">
                  <div className="flex-1">
                    <Label className="text-xs text-muted-foreground">Diameter (in)</Label>
                    <Input
                      type="number"
                      step="0.125"
                      value={ring.diameter}
                      onChange={(e) => updateRing(ring.id, "diameter", Number.parseFloat(e.target.value))}
                    />
                  </div>
                  <div className="flex-1">
                    <Label className="text-xs text-muted-foreground">Segments</Label>
                    <Input
                      type="number"
                      value={ring.segments}
                      onChange={(e) => updateRing(ring.id, "segments", Number.parseInt(e.target.value))}
                    />
                  </div>
                </div>
                {rings.length > 1 && (
                  <Button onClick={() => removeRing(ring.id)} size="icon" variant="ghost">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="flex gap-2">
          <Button onClick={calculateRings} className="flex-1">
            Calculate Segments
          </Button>
          <Button onClick={reset} variant="outline">
            Reset
          </Button>
        </div>

        {results.length > 0 && (
          <div className="space-y-4 rounded-lg border bg-muted/50 p-4">
            <h3 className="font-semibold">Segmented Turning Results</h3>

            <div className="space-y-4">
              {results.map((result, index) => (
                <div key={result.id} className="space-y-3 rounded-lg border bg-background p-4">
                  <div className="flex items-center gap-2">
                    <Badge>Ring #{index + 1}</Badge>
                    <span className="text-sm text-muted-foreground">
                      {result.diameter}" diameter, {result.segments} segments
                    </span>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <div className="text-sm text-muted-foreground">Segment Width (Chord)</div>
                      <div className="text-xl font-bold text-primary">{result.segmentWidth.toFixed(3)}"</div>
                    </div>

                    <div>
                      <div className="text-sm text-muted-foreground">Miter Angle</div>
                      <div className="text-xl font-bold text-primary">{result.miterAngle.toFixed(2)}°</div>
                    </div>

                    <div>
                      <div className="text-sm text-muted-foreground">Segment Angle</div>
                      <div className="text-xl font-bold text-primary">{result.segmentAngle.toFixed(2)}°</div>
                    </div>

                    <div>
                      <div className="text-sm text-muted-foreground">Ring Circumference</div>
                      <div className="text-xl font-bold text-primary">{result.circumference.toFixed(2)}"</div>
                    </div>
                  </div>

                  <div className="space-y-1 text-xs text-muted-foreground">
                    <div>
                      Total wood needed:{" "}
                      {((result.segmentWidth * result.segments * Number.parseFloat(thickness)) / 144).toFixed(2)} board
                      feet
                    </div>
                    <div>
                      Glue surface area per segment: {(result.segmentWidth * Number.parseFloat(thickness)).toFixed(2)}{" "}
                      sq in
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-2 rounded border bg-background p-3 text-sm">
              <h4 className="font-semibold">Assembly Instructions:</h4>
              <ol className="ml-4 list-decimal space-y-1 text-muted-foreground">
                <li>Cut all segments with miter angles on both ends</li>
                <li>Use a segmented turning sled or miter gauge for accuracy</li>
                <li>Dry fit each ring before gluing to ensure proper closure</li>
                <li>Use band clamps or hose clamps for even glue pressure around the ring</li>
                <li>Stack and glue rings together, aligning seams for visual interest</li>
                <li>Mount on lathe and turn to final shape</li>
                <li>Consider contrasting wood species for feature rings</li>
              </ol>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
