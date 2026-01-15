"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Wrench } from "lucide-react"

export function ScrewCalculator() {
  const [screwSize, setScrewSize] = useState<string>("#8")
  const [woodType, setWoodType] = useState<string>("hardwood")

  const screwDatabase: Record<
    string,
    { diameter: number; pilot: { softwood: string; hardwood: string }; countersink: string; shank: string }
  > = {
    "#2": { diameter: 0.086, pilot: { softwood: '1/16"', hardwood: '5/64"' }, countersink: '7/32"', shank: '5/64"' },
    "#4": { diameter: 0.112, pilot: { softwood: '5/64"', hardwood: '3/32"' }, countersink: '1/4"', shank: '7/64"' },
    "#6": { diameter: 0.138, pilot: { softwood: '3/32"', hardwood: '7/64"' }, countersink: '9/32"', shank: '9/64"' },
    "#8": { diameter: 0.164, pilot: { softwood: '7/64"', hardwood: '1/8"' }, countersink: '5/16"', shank: '5/32"' },
    "#10": {
      diameter: 0.19,
      pilot: { softwood: '1/8"', hardwood: '9/64"' },
      countersink: '3/8"',
      shank: '3/16"',
    },
    "#12": {
      diameter: 0.216,
      pilot: { softwood: '9/64"', hardwood: '5/32"' },
      countersink: '7/16"',
      shank: '7/32"',
    },
  }

  const screwInfo = screwDatabase[screwSize]
  const pilotHole = woodType === "hardwood" ? screwInfo.pilot.hardwood : screwInfo.pilot.softwood

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Wrench className="h-5 w-5" />
          Screw & Fastener Reference
        </CardTitle>
        <CardDescription>Pilot hole sizes and specifications for wood screws</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="screwSize">Screw Size</Label>
            <Select value={screwSize} onValueChange={setScrewSize}>
              <SelectTrigger id="screwSize">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="#2">#2 (0.086")</SelectItem>
                <SelectItem value="#4">#4 (0.112")</SelectItem>
                <SelectItem value="#6">#6 (0.138")</SelectItem>
                <SelectItem value="#8">#8 (0.164")</SelectItem>
                <SelectItem value="#10">#10 (0.190")</SelectItem>
                <SelectItem value="#12">#12 (0.216")</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="woodType">Wood Type</Label>
            <Select value={woodType} onValueChange={setWoodType}>
              <SelectTrigger id="woodType">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="softwood">Softwood (pine, cedar, fir)</SelectItem>
                <SelectItem value="hardwood">Hardwood (oak, maple, walnut)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-4">
          <div className="grid gap-4 rounded-lg bg-muted p-4 sm:grid-cols-2">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Pilot Hole Size</p>
              <p className="text-2xl font-bold">{pilotHole}</p>
              <p className="text-xs text-muted-foreground">For {woodType}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Countersink Diameter</p>
              <p className="text-2xl font-bold">{screwInfo.countersink}</p>
              <p className="text-xs text-muted-foreground">For screw head</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Shank Clearance Hole</p>
              <p className="text-2xl font-bold">{screwInfo.shank}</p>
              <p className="text-xs text-muted-foreground">Through first board</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Screw Diameter</p>
              <p className="text-2xl font-bold">{screwInfo.diameter}"</p>
              <p className="text-xs text-muted-foreground">Actual size</p>
            </div>
          </div>

          <div className="rounded-lg border border-border bg-card p-4">
            <h3 className="mb-2 font-semibold">Drilling Instructions</h3>
            <ul className="space-y-1 text-sm text-muted-foreground">
              <li>
                • <strong>Pilot hole:</strong> Drill {pilotHole} into receiving board
              </li>
              <li>
                • <strong>Shank hole:</strong> Drill {screwInfo.shank} through first board (optional, prevents
                splitting)
              </li>
              <li>
                • <strong>Countersink:</strong> Use {screwInfo.countersink} bit for flush or recessed screw heads
              </li>
              <li>• Pilot hole depth should be slightly less than screw length</li>
              <li>• Use countersink bit after pilot hole for clean results</li>
              <li>• Tapered drill bits combine pilot and countersink operations</li>
            </ul>
          </div>

          <div className="rounded-lg border border-border bg-card p-4">
            <h3 className="mb-3 font-semibold">Screw Length Guide</h3>
            <div className="space-y-2 text-sm text-muted-foreground">
              <div className="flex justify-between">
                <span>Face frame attachment:</span>
                <span className="font-mono font-semibold">1-1/4" to 1-1/2"</span>
              </div>
              <div className="flex justify-between">
                <span>Cabinet box assembly:</span>
                <span className="font-mono font-semibold">1-1/4"</span>
              </div>
              <div className="flex justify-between">
                <span>Hinge mounting:</span>
                <span className="font-mono font-semibold">5/8" to 3/4"</span>
              </div>
              <div className="flex justify-between">
                <span>Drawer slide mounting:</span>
                <span className="font-mono font-semibold">1/2" to 5/8"</span>
              </div>
              <div className="flex justify-between">
                <span>General rule:</span>
                <span className="font-mono font-semibold">2/3 into receiving board</span>
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-amber-500/20 bg-amber-500/10 p-4">
            <h4 className="mb-2 font-semibold text-amber-700 dark:text-amber-400">Best Practices</h4>
            <ul className="space-y-1 text-sm text-amber-700 dark:text-amber-400">
              <li>• Always drill pilot holes in hardwood to prevent splitting</li>
              <li>• Use wax or soap to lubricate screws for easier driving</li>
              <li>• Don't overtighten - stop when head is flush</li>
              <li>• Pre-drill near board ends (within 2" of edge)</li>
              <li>• Use appropriate driver bit to prevent cam-out</li>
            </ul>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
