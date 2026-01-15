"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Ruler } from "lucide-react"

export function SegmentedCurveCalculator() {
  const [radius, setRadius] = useState("")
  const [maxSegmentLength, setMaxSegmentLength] = useState("")
  const [numSegments, setNumSegments] = useState<number | null>(null)
  const [segmentAngle, setSegmentAngle] = useState<number | null>(null)
  const [miterAngle, setMiterAngle] = useState<number | null>(null)
  const [chordLength, setChordLength] = useState<number | null>(null)

  const calculateSegments = () => {
    const r = Number.parseFloat(radius)
    const maxLen = Number.parseFloat(maxSegmentLength)

    if (r > 0 && maxLen > 0) {
      // Calculate angle subtended by max chord length
      // chord = 2 * r * sin(θ/2), solving for θ
      const halfAngleRad = Math.asin(Math.min(maxLen / (2 * r), 1))
      const segmentAngleRad = 2 * halfAngleRad
      const segmentAngleDeg = (segmentAngleRad * 180) / Math.PI

      // Calculate number of segments for 90° curve (quarter circle)
      const quarterCircleSegments = Math.ceil(90 / segmentAngleDeg)
      setNumSegments(quarterCircleSegments)

      setSegmentAngle(segmentAngleDeg)

      // Miter angle is half the segment angle
      const miter = segmentAngleDeg / 2
      setMiterAngle(miter)

      // Calculate actual chord length
      const actualChord = 2 * r * Math.sin((segmentAngleDeg * Math.PI) / 360)
      setChordLength(actualChord)
    }
  }

  const reset = () => {
    setRadius("")
    setMaxSegmentLength("")
    setNumSegments(null)
    setSegmentAngle(null)
    setMiterAngle(null)
    setChordLength(null)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Ruler className="h-5 w-5" />
          Segmented Curve Calculator
        </CardTitle>
        <CardDescription>Build curves from straight segments for trim work and curved staircases</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="curve-radius">Desired Radius</Label>
            <div className="flex gap-2">
              <Input
                id="curve-radius"
                type="number"
                step="0.5"
                placeholder="e.g., 48"
                value={radius}
                onChange={(e) => setRadius(e.target.value)}
              />
              <span className="flex items-center text-sm text-muted-foreground">in</span>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="max-segment">Maximum Segment Length</Label>
            <div className="flex gap-2">
              <Input
                id="max-segment"
                type="number"
                step="0.5"
                placeholder="e.g., 12"
                value={maxSegmentLength}
                onChange={(e) => setMaxSegmentLength(e.target.value)}
              />
              <span className="flex items-center text-sm text-muted-foreground">in</span>
            </div>
          </div>
        </div>

        <div className="flex gap-2">
          <Button onClick={calculateSegments} className="flex-1">
            Calculate Segments
          </Button>
          <Button onClick={reset} variant="outline">
            Reset
          </Button>
        </div>

        {numSegments !== null && (
          <div className="space-y-4 rounded-lg border bg-muted/50 p-4">
            <h3 className="font-semibold">Segmentation Results</h3>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <div className="text-sm text-muted-foreground">Segments per 90°</div>
                <div className="text-2xl font-bold text-primary">{numSegments}</div>
              </div>

              <div>
                <div className="text-sm text-muted-foreground">Angle Between Segments</div>
                <div className="text-2xl font-bold text-primary">{segmentAngle?.toFixed(2)}°</div>
              </div>

              <div>
                <div className="text-sm text-muted-foreground">Miter Angle (Each End)</div>
                <div className="text-2xl font-bold text-primary">{miterAngle?.toFixed(2)}°</div>
              </div>

              <div>
                <div className="text-sm text-muted-foreground">Segment Length</div>
                <div className="text-2xl font-bold text-primary">{chordLength?.toFixed(3)}"</div>
              </div>
            </div>

            <div className="space-y-3 rounded border bg-background p-3 text-sm">
              <h4 className="font-semibold">Cutting Instructions:</h4>
              <ul className="ml-4 list-disc space-y-1 text-muted-foreground">
                <li>Cut each segment to {chordLength?.toFixed(3)}" length</li>
                <li>Set miter saw to {miterAngle?.toFixed(2)}° for both ends</li>
                <li>Cut one end, then flip the board to cut the other end</li>
                <li>For a full 90° curve, you need {numSegments} segments</li>
                <li>For 180° (semicircle), you need {numSegments ? numSegments * 2 : 0} segments</li>
              </ul>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
