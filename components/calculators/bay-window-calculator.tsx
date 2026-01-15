"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export function BayWindowCalculator() {
  const [sections, setSections] = useState("3")
  const [totalAngle, setTotalAngle] = useState("90")

  const calculate = () => {
    const numSections = Number.parseInt(sections) || 3
    const angle = Number.parseFloat(totalAngle) || 90

    if (numSections < 2 || angle <= 0 || angle >= 180) {
      return null
    }

    // Calculate angles for bay window trim
    // Typically: center section is straight, side sections are angled

    let results

    if (numSections === 3) {
      // Most common: 3-section bay (two side angles)
      const sideAngle = angle / 2
      const miterAngle = sideAngle / 2

      results = {
        sections: [
          { position: "Left", miterLeft: miterAngle, miterRight: miterAngle },
          { position: "Center", miterLeft: miterAngle, miterRight: miterAngle },
          { position: "Right", miterLeft: miterAngle, miterRight: miterAngle },
        ],
        sideAngle: sideAngle.toFixed(2),
        miterAngle: miterAngle.toFixed(2),
      }
    } else if (numSections === 5) {
      // 5-section bay (four side angles)
      const sideAngle = angle / 4
      const miterAngle = sideAngle / 2

      results = {
        sections: Array.from({ length: 5 }, (_, i) => ({
          position: i === 0 ? "Far Left" : i === 1 ? "Left" : i === 2 ? "Center" : i === 3 ? "Right" : "Far Right",
          miterLeft: miterAngle,
          miterRight: miterAngle,
        })),
        sideAngle: sideAngle.toFixed(2),
        miterAngle: miterAngle.toFixed(2),
      }
    } else {
      // Custom number of sections - divide evenly
      const anglePerSection = angle / (numSections - 1)
      const miterAngle = anglePerSection / 2

      results = {
        sections: Array.from({ length: numSections }, (_, i) => ({
          position: `Section ${i + 1}`,
          miterLeft: miterAngle,
          miterRight: miterAngle,
        })),
        sideAngle: anglePerSection.toFixed(2),
        miterAngle: miterAngle.toFixed(2),
      }
    }

    return results
  }

  const results = calculate()

  return (
    <Card>
      <CardHeader>
        <CardTitle>Bay Window Calculator</CardTitle>
        <CardDescription>Calculate miter angles for bay window trim work</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="sections">Number of Window Sections</Label>
            <Select value={sections} onValueChange={setSections}>
              <SelectTrigger id="sections">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="3">3 Sections (Common)</SelectItem>
                <SelectItem value="5">5 Sections</SelectItem>
                <SelectItem value="4">4 Sections</SelectItem>
                <SelectItem value="6">6 Sections</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="total-angle">Total Bay Angle (degrees)</Label>
            <Input
              id="total-angle"
              type="number"
              value={totalAngle}
              onChange={(e) => setTotalAngle(e.target.value)}
              step="1"
              min="1"
              max="179"
            />
            <p className="text-xs text-muted-foreground">Common: 90° (45° sides) or 135° (67.5° sides)</p>
          </div>
        </div>

        {results && (
          <div className="space-y-4 rounded-lg border bg-muted/50 p-4">
            <div className="space-y-2">
              <h3 className="font-semibold">Bay Window Trim Angles</h3>
              <div className="grid gap-2">
                <div className="rounded bg-background p-3">
                  <p className="text-sm text-muted-foreground">Each Side Angle</p>
                  <p className="text-2xl font-bold">{results.sideAngle}°</p>
                </div>
                <div className="rounded bg-background p-3">
                  <p className="text-sm text-muted-foreground">Miter Cut Angle (for saw)</p>
                  <p className="text-2xl font-bold">{results.miterAngle}°</p>
                </div>
              </div>
            </div>

            <div className="space-y-2 border-t pt-3">
              <h4 className="text-sm font-medium">Trim Cutting Guide</h4>
              <div className="space-y-2">
                {results.sections.map((section, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between rounded border bg-background p-2 text-sm"
                  >
                    <span className="font-medium">{section.position}</span>
                    <span className="text-muted-foreground">
                      Left: {section.miterLeft.toFixed(1)}° | Right: {section.miterRight.toFixed(1)}°
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2 border-t pt-3">
              <h4 className="text-sm font-medium">Installation Notes</h4>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>• Measure actual window angles before cutting</li>
                <li>• Cut test pieces from scrap first</li>
                <li>• Work from center section outward</li>
                <li>• Use coping for inside corners if preferred</li>
              </ul>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
