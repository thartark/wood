"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calculator } from "lucide-react"

export function CrownMoldingCalculator() {
  const [cornerAngle, setCornerAngle] = useState("90")
  const [springAngle, setSpringAngle] = useState("38")
  const [cutOrientation, setCutOrientation] = useState<"flat" | "nested">("flat")
  const [miterAngle, setMiterAngle] = useState<number | null>(null)
  const [bevelAngle, setBevelAngle] = useState<number | null>(null)

  const calculate = () => {
    const corner = Number.parseFloat(cornerAngle)
    const spring = Number.parseFloat(springAngle)

    if (isNaN(corner) || isNaN(spring) || corner <= 0 || corner >= 180 || spring <= 0 || spring >= 90) {
      alert("Please enter valid angles")
      return
    }

    // Convert to radians
    const cornerRad = (corner * Math.PI) / 180
    const springRad = (spring * Math.PI) / 180

    if (cutOrientation === "flat") {
      // Flat cut (molding lying flat on saw)
      const miter = Math.atan(Math.cos(springRad) * Math.tan(cornerRad / 2))
      const bevel = Math.asin(Math.sin(springRad) * Math.sin(cornerRad / 2))

      setMiterAngle((miter * 180) / Math.PI)
      setBevelAngle((bevel * 180) / Math.PI)
    } else {
      // Nested cut (molding positioned against fence as installed)
      const miter = cornerRad / 2
      setMiterAngle((miter * 180) / Math.PI)
      setBevelAngle(0) // No bevel for nested cuts
    }
  }

  const reset = () => {
    setCornerAngle("90")
    setSpringAngle("38")
    setCutOrientation("flat")
    setMiterAngle(null)
    setBevelAngle(null)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Crown Molding Calculator</CardTitle>
        <CardDescription>Calculate precise angles for crown molding installation</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="corner-angle-crown">Corner Angle (degrees)</Label>
              <Input
                id="corner-angle-crown"
                type="number"
                value={cornerAngle}
                onChange={(e) => setCornerAngle(e.target.value)}
                placeholder="90"
                step="0.1"
              />
              <p className="text-sm text-muted-foreground">Wall corner angle (usually 90°)</p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="spring-angle">Spring Angle (degrees)</Label>
              <Input
                id="spring-angle"
                type="number"
                value={springAngle}
                onChange={(e) => setSpringAngle(e.target.value)}
                placeholder="38"
                step="0.1"
              />
              <p className="text-sm text-muted-foreground">Molding spring angle (38° or 45° typical)</p>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="cut-orientation">Cut Orientation</Label>
            <Select value={cutOrientation} onValueChange={(value: "flat" | "nested") => setCutOrientation(value)}>
              <SelectTrigger id="cut-orientation">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="flat">Flat (molding lying flat on saw)</SelectItem>
                <SelectItem value="nested">Nested (molding against fence)</SelectItem>
              </SelectContent>
            </Select>
            <p className="text-sm text-muted-foreground">How you'll position the molding on the saw</p>
          </div>

          <div className="flex gap-3">
            <Button onClick={calculate} className="gap-2">
              <Calculator className="h-4 w-4" />
              Calculate
            </Button>
            <Button onClick={reset} variant="outline">
              Reset
            </Button>
          </div>
        </div>

        {miterAngle !== null && bevelAngle !== null && (
          <div className="space-y-4 rounded-lg border border-border bg-muted/50 p-6">
            <h3 className="font-semibold text-foreground">Results</h3>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">Miter Angle</p>
                <p className="text-2xl font-bold text-primary">{miterAngle.toFixed(2)}°</p>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">Bevel Angle</p>
                <p className="text-2xl font-bold text-accent">{bevelAngle.toFixed(2)}°</p>
              </div>
            </div>
            <div className="rounded-lg bg-background p-4">
              <p className="text-sm leading-relaxed text-foreground">
                <strong>How to use:</strong>{" "}
                {cutOrientation === "flat"
                  ? `Lay the crown molding flat on the saw bed. Set miter to ${miterAngle.toFixed(
                      2,
                    )}° and bevel to ${bevelAngle.toFixed(2)}°.`
                  : `Position the crown molding against the fence as it will be installed. Set miter to ${miterAngle.toFixed(
                      2,
                    )}° with no bevel.`}
              </p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
