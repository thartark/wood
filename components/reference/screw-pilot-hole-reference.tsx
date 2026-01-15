import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Wrench } from "lucide-react"

export function ScrewPilotHoleReference() {
  const woodScrews = [
    { gauge: "#6", shank: '9/64"', pilot_hardwood: '3/32"', pilot_softwood: '5/64"', countersink: '1/4"' },
    { gauge: "#8", shank: '11/64"', pilot_hardwood: '7/64"', pilot_softwood: '3/32"', countersink: '5/16"' },
    { gauge: "#10", shank: '3/16"', pilot_hardwood: '1/8"', pilot_softwood: '7/64"', countersink: '3/8"' },
    { gauge: "#12", shank: '7/32"', pilot_hardwood: '9/64"', pilot_softwood: '1/8"', countersink: '7/16"' },
    { gauge: "#14", shank: '1/4"', pilot_hardwood: '5/32"', pilot_softwood: '9/64"', countersink: '1/2"' },
  ]

  const pocketHoleScrews = [
    { thickness: '1/2"', screw: '1"', setting: '1/2"' },
    { thickness: '5/8"', screw: '1-1/4"', setting: '5/8"' },
    { thickness: '3/4"', screw: '1-1/4"', setting: '3/4"' },
    { thickness: '1"', screw: '1-1/2"', setting: '1"' },
    { thickness: '1-1/2"', screw: '2-1/2"', setting: '1-1/2"' },
  ]

  const drywall = [
    { thickness: '1/2"', screw_length: '1-1/4"', use: "Standard walls" },
    { thickness: '5/8"', screw_length: '1-5/8"', use: "Ceiling or double layer" },
  ]

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Wrench className="h-5 w-5" />
            Wood Screw Pilot Holes
          </CardTitle>
          <CardDescription>Drill bit sizes for pilot holes and countersinks</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Screw Gauge</TableHead>
                <TableHead>Shank Hole</TableHead>
                <TableHead>Pilot (Hardwood)</TableHead>
                <TableHead>Pilot (Softwood)</TableHead>
                <TableHead>Countersink</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {woodScrews.map((item, i) => (
                <TableRow key={i}>
                  <TableCell className="font-medium">{item.gauge}</TableCell>
                  <TableCell>{item.shank}</TableCell>
                  <TableCell>{item.pilot_hardwood}</TableCell>
                  <TableCell>{item.pilot_softwood}</TableCell>
                  <TableCell>{item.countersink}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <div className="mt-4 space-y-2 text-sm text-muted-foreground">
            <p className="font-semibold">Guidelines:</p>
            <ul className="ml-4 list-disc space-y-1">
              <li>Shank hole: Full diameter hole in top piece for screw to pass through freely</li>
              <li>Pilot hole: Smaller hole in bottom piece to prevent splitting</li>
              <li>Use hardwood pilot size for dense woods (oak, maple, walnut)</li>
              <li>Use softwood pilot size for softer woods (pine, cedar, poplar)</li>
            </ul>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Pocket Hole Screws</CardTitle>
          <CardDescription>Kreg-style pocket hole screw selection guide</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Material Thickness</TableHead>
                <TableHead>Screw Length</TableHead>
                <TableHead>Jig Setting</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {pocketHoleScrews.map((item, i) => (
                <TableRow key={i}>
                  <TableCell className="font-medium">{item.thickness}</TableCell>
                  <TableCell>{item.screw}</TableCell>
                  <TableCell>{item.setting}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <div className="mt-4 text-sm text-muted-foreground">
            <p className="font-semibold">Tip:</p>
            <p>Always set your pocket hole jig to match the thickness of the material you're drilling.</p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Drywall Screws</CardTitle>
          <CardDescription>Screw length selection for drywall installation</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Drywall Thickness</TableHead>
                <TableHead>Screw Length</TableHead>
                <TableHead>Typical Use</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {drywall.map((item, i) => (
                <TableRow key={i}>
                  <TableCell className="font-medium">{item.thickness}</TableCell>
                  <TableCell>{item.screw_length}</TableCell>
                  <TableCell>{item.use}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
