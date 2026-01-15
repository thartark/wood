"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Info } from "lucide-react"

export function MortiseTenonCalculator() {
  const [tenonWidth, setTenonWidth] = useState("3")
  const [tenonLength, setTenonLength] = useState("1.5")
  const [stockThickness, setStockThickness] = useState("1.5")
  const [jointType, setJointType] = useState("through")

  const width = Number.parseFloat(tenonWidth) || 0
  const length = Number.parseFloat(tenonLength) || 0
  const thickness = Number.parseFloat(stockThickness) || 0

  // Calculate mortise and tenon dimensions
  // Rule of thumb: tenon thickness should be 1/3 of stock thickness
  const tenonThickness = thickness / 3
  const mortiseWidth = tenonThickness + 0.015 // Add 0.015" clearance
  const mortiseDepth = jointType === "through" ? thickness : length + 0.125
  const mortiseLength = width
  const shoulderWidth = (thickness - tenonThickness) / 2

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Mortise & Tenon Calculator</CardTitle>
          <CardDescription>Calculate precise dimensions for mortise and tenon joinery</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="tenon-width">Tenon Width (inches)</Label>
              <Input
                id="tenon-width"
                type="number"
                value={tenonWidth}
                onChange={(e) => setTenonWidth(e.target.value)}
                step="0.125"
                min="0"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="tenon-length">Tenon Length (inches)</Label>
              <Input
                id="tenon-length"
                type="number"
                value={tenonLength}
                onChange={(e) => setTenonLength(e.target.value)}
                step="0.125"
                min="0"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="stock-thickness">Stock Thickness (inches)</Label>
              <Input
                id="stock-thickness"
                type="number"
                value={stockThickness}
                onChange={(e) => setStockThickness(e.target.value)}
                step="0.125"
                min="0"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="joint-type">Joint Type</Label>
              <Select value={jointType} onValueChange={setJointType}>
                <SelectTrigger id="joint-type">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="through">Through Mortise</SelectItem>
                  <SelectItem value="blind">Blind Mortise</SelectItem>
                  <SelectItem value="haunched">Haunched Tenon</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {width > 0 && length > 0 && thickness > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Joint Dimensions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <div className="mb-3 text-sm font-medium">Tenon Dimensions</div>
                <div className="space-y-2 rounded-lg border p-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Width:</span>
                    <span className="font-medium">{width.toFixed(3)}"</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Thickness:</span>
                    <span className="font-medium">{tenonThickness.toFixed(3)}"</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Length:</span>
                    <span className="font-medium">{length.toFixed(3)}"</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Shoulder Width:</span>
                    <span className="font-medium">{shoulderWidth.toFixed(3)}"</span>
                  </div>
                </div>
              </div>

              <div>
                <div className="mb-3 text-sm font-medium">Mortise Dimensions</div>
                <div className="space-y-2 rounded-lg border p-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Length:</span>
                    <span className="font-medium">{mortiseLength.toFixed(3)}"</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Width:</span>
                    <span className="font-medium">{mortiseWidth.toFixed(3)}"</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Depth:</span>
                    <span className="font-medium">{mortiseDepth.toFixed(3)}"</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Clearance:</span>
                    <span className="font-medium">0.015"</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-lg border bg-muted/50 p-4">
              <div className="mb-2 text-sm font-medium">Chisel Recommendation</div>
              <div className="text-sm text-muted-foreground">
                Use a{" "}
                {mortiseWidth <= 0.25 ? '1/4"' : mortiseWidth <= 0.375 ? '3/8"' : mortiseWidth <= 0.5 ? '1/2"' : '5/8"'}
                " chisel for this mortise width
              </div>
            </div>

            <Alert>
              <Info className="h-4 w-4" />
              <AlertDescription>
                <div className="space-y-2 text-sm">
                  <p className="font-medium">Joint Guidelines:</p>
                  <ul className="list-disc space-y-1 pl-5">
                    <li>Tenon thickness is 1/3 of stock thickness (rule of thumb)</li>
                    <li>Mortise has 0.015" clearance for proper fit</li>
                    <li>Shoulders should be equal width on both sides for strength</li>
                    <li>
                      {jointType === "through"
                        ? "Through mortises need clean exits - back with scrap wood when drilling"
                        : jointType === "haunched"
                          ? "Haunched tenons provide extra glue surface for frame joinery"
                          : 'Blind mortises should be 1/8" deeper than tenon length'}
                    </li>
                    <li>Test fit before glue-up - tenon should go in with light mallet taps</li>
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
