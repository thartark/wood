"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Box } from "lucide-react"

export function DrawerSlideCalculator() {
  const [drawerDepth, setDrawerDepth] = useState<string>("18")
  const [cabinetDepth, setCabinetDepth] = useState<string>("24")
  const [drawerWidth, setDrawerWidth] = useState<string>("15")
  const [expectedLoad, setExpectedLoad] = useState<string>("medium")
  const [mountType, setMountType] = useState<string>("side")

  const calculateSlides = () => {
    const depth = Number.parseFloat(drawerDepth)
    const cabinet = Number.parseFloat(cabinetDepth)
    const width = Number.parseFloat(drawerWidth)

    if (!depth || !cabinet || !width) return null

    // Determine slide length (round down to nearest inch, typically)
    const slideLength = Math.floor(depth)

    // Common slide lengths
    const standardLengths = [10, 12, 14, 16, 18, 20, 22, 24]
    const recommendedLength = standardLengths.find((l) => l >= slideLength) || slideLength

    // Calculate clearance needed
    let sideSpacing = 0.5
    let bottomClearance = 0.5
    let rearClearance = 1

    if (mountType === "undermount") {
      sideSpacing = 0
      bottomClearance = 0.75
      rearClearance = 2
    }

    // Calculate minimum cabinet width needed
    const minCabinetWidth = width + sideSpacing * 2

    // Weight capacity estimation
    let weightCapacity = ""
    if (expectedLoad === "light") {
      weightCapacity = "50-75 lbs"
    } else if (expectedLoad === "medium") {
      weightCapacity = "75-100 lbs"
    } else {
      weightCapacity = "100+ lbs (heavy-duty slides)"
    }

    return {
      slideLength: recommendedLength,
      sideSpacing,
      bottomClearance,
      rearClearance,
      minCabinetWidth,
      weightCapacity,
      mountType,
    }
  }

  const result = calculateSlides()

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Box className="h-5 w-5" />
          Drawer Slide Calculator
        </CardTitle>
        <CardDescription>Calculate drawer slide length and clearance requirements</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="drawerDepth">Drawer Depth (inches)</Label>
            <Input
              id="drawerDepth"
              type="number"
              step="0.125"
              value={drawerDepth}
              onChange={(e) => setDrawerDepth(e.target.value)}
              placeholder="e.g., 18"
            />
            <p className="text-xs text-muted-foreground">Front to back</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="cabinetDepth">Cabinet Depth (inches)</Label>
            <Input
              id="cabinetDepth"
              type="number"
              step="0.125"
              value={cabinetDepth}
              onChange={(e) => setCabinetDepth(e.target.value)}
              placeholder="e.g., 24"
            />
            <p className="text-xs text-muted-foreground">Inside cabinet depth</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="drawerWidth">Drawer Width (inches)</Label>
            <Input
              id="drawerWidth"
              type="number"
              step="0.125"
              value={drawerWidth}
              onChange={(e) => setDrawerWidth(e.target.value)}
              placeholder="e.g., 15"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="mountType">Mount Type</Label>
            <Select value={mountType} onValueChange={setMountType}>
              <SelectTrigger id="mountType">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="side">Side Mount</SelectItem>
                <SelectItem value="undermount">Under Mount</SelectItem>
                <SelectItem value="center">Center Mount</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="expectedLoad">Expected Load</Label>
            <Select value={expectedLoad} onValueChange={setExpectedLoad}>
              <SelectTrigger id="expectedLoad">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="light">Light (utensils, office)</SelectItem>
                <SelectItem value="medium">Medium (clothes, dishes)</SelectItem>
                <SelectItem value="heavy">Heavy (files, tools)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {result && (
          <div className="space-y-4">
            <div className="grid gap-4 rounded-lg bg-muted p-4 sm:grid-cols-2">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Recommended Slide Length</p>
                <p className="text-2xl font-bold">{result.slideLength}"</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Weight Capacity</p>
                <p className="text-lg font-bold leading-tight">{result.weightCapacity}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Side Clearance Each Side</p>
                <p className="text-2xl font-bold">{result.sideSpacing}"</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Bottom Clearance</p>
                <p className="text-2xl font-bold">{result.bottomClearance}"</p>
              </div>
            </div>

            <div className="rounded-lg border border-border bg-card p-4">
              <h3 className="mb-2 font-semibold">Installation Specifications</h3>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>• Slide length: {result.slideLength}" (standard size)</li>
                <li>• Minimum cabinet width: {result.minCabinetWidth.toFixed(2)}"</li>
                <li>• Side spacing: {result.sideSpacing}" each side</li>
                <li>• Bottom clearance: {result.bottomClearance}"</li>
                <li>• Rear clearance: {result.rearClearance}" from back wall</li>
                {result.mountType === "undermount" && (
                  <>
                    <li>• Under-mount slides attach to drawer bottom</li>
                    <li>• Cleaner look, no visible hardware</li>
                    <li>• Requires precise installation</li>
                  </>
                )}
                {result.mountType === "side" && (
                  <>
                    <li>• Side-mount slides attach to drawer sides</li>
                    <li>• Easier to install and adjust</li>
                    <li>• Most common type for DIY</li>
                  </>
                )}
                {result.mountType === "center" && (
                  <>
                    <li>• Center-mount slides attach under drawer center</li>
                    <li>• Good for narrow drawers</li>
                    <li>• Lower weight capacity</li>
                  </>
                )}
              </ul>
            </div>

            <div className="rounded-lg border border-blue-500/20 bg-blue-500/10 p-4">
              <h4 className="mb-2 font-semibold text-blue-700 dark:text-blue-400">Installation Tips</h4>
              <ul className="space-y-1 text-sm text-blue-700 dark:text-blue-400">
                <li>• Measure carefully - accuracy is critical</li>
                <li>• Use a spacer to ensure consistent height</li>
                <li>• Install cabinet portion first, then drawer portion</li>
                <li>• Test operation before final mounting</li>
                <li>• Soft-close slides prevent slamming</li>
                <li>• Full-extension slides provide full drawer access</li>
              </ul>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
