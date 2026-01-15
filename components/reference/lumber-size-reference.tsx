import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Ruler } from "lucide-react"

export function LumberSizeReference() {
  const dimensionalLumber = [
    { nominal: "1×2", actual: '0.75" × 1.5"' },
    { nominal: "1×3", actual: '0.75" × 2.5"' },
    { nominal: "1×4", actual: '0.75" × 3.5"' },
    { nominal: "1×6", actual: '0.75" × 5.5"' },
    { nominal: "1×8", actual: '0.75" × 7.25"' },
    { nominal: "1×10", actual: '0.75" × 9.25"' },
    { nominal: "1×12", actual: '0.75" × 11.25"' },
    { nominal: "2×2", actual: '1.5" × 1.5"' },
    { nominal: "2×3", actual: '1.5" × 2.5"' },
    { nominal: "2×4", actual: '1.5" × 3.5"' },
    { nominal: "2×6", actual: '1.5" × 5.5"' },
    { nominal: "2×8", actual: '1.5" × 7.25"' },
    { nominal: "2×10", actual: '1.5" × 9.25"' },
    { nominal: "2×12", actual: '1.5" × 11.25"' },
    { nominal: "4×4", actual: '3.5" × 3.5"' },
    { nominal: "4×6", actual: '3.5" × 5.5"' },
    { nominal: "6×6", actual: '5.5" × 5.5"' },
  ]

  const hardwoodSizes = [
    { thickness: '4/4 (1")', surfaced: '0.75"', rough: '1.0"' },
    { thickness: '5/4 (1.25")', surfaced: '1.0"', rough: '1.25"' },
    { thickness: '6/4 (1.5")', surfaced: '1.25"', rough: '1.5"' },
    { thickness: '8/4 (2")', surfaced: '1.75"', rough: '2.0"' },
    { thickness: '10/4 (2.5")', surfaced: '2.25"', rough: '2.5"' },
    { thickness: '12/4 (3")', surfaced: '2.75"', rough: '3.0"' },
  ]

  const plywood = [
    { type: "Standard Plywood", size: "4' × 8'" },
    { type: "Half Sheet", size: "4' × 4'" },
    { type: "Quarter Sheet", size: "2' × 4'" },
    { type: "European Panel", size: "5' × 5'" },
  ]

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Ruler className="h-5 w-5" />
            Dimensional Lumber (Softwood)
          </CardTitle>
          <CardDescription>Nominal sizes vs actual dimensions for construction lumber</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nominal Size</TableHead>
                <TableHead>Actual Size</TableHead>
                <TableHead>Nominal Size</TableHead>
                <TableHead>Actual Size</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {Array.from({ length: Math.ceil(dimensionalLumber.length / 2) }).map((_, i) => {
                const left = dimensionalLumber[i * 2]
                const right = dimensionalLumber[i * 2 + 1]
                return (
                  <TableRow key={i}>
                    <TableCell className="font-medium">{left.nominal}</TableCell>
                    <TableCell>{left.actual}</TableCell>
                    <TableCell className="font-medium">{right?.nominal || "-"}</TableCell>
                    <TableCell>{right?.actual || "-"}</TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Hardwood Lumber Thickness</CardTitle>
          <CardDescription>Quarter system for hardwood lumber (surfaced S2S vs rough sawn)</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Quarter Thickness</TableHead>
                <TableHead>Surfaced (S2S)</TableHead>
                <TableHead>Rough Sawn</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {hardwoodSizes.map((item, i) => (
                <TableRow key={i}>
                  <TableCell className="font-medium">{item.thickness}</TableCell>
                  <TableCell>{item.surfaced}</TableCell>
                  <TableCell>{item.rough}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <div className="mt-4 text-sm text-muted-foreground">
            <p className="font-semibold">Note:</p>
            <p>Hardwood is typically sold by board feet. S2S = Surfaced Two Sides (planed smooth on both faces).</p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Sheet Goods Standard Sizes</CardTitle>
          <CardDescription>Common plywood and MDF panel dimensions</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Type</TableHead>
                <TableHead>Dimensions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {plywood.map((item, i) => (
                <TableRow key={i}>
                  <TableCell className="font-medium">{item.type}</TableCell>
                  <TableCell>{item.size}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <div className="mt-4 text-sm text-muted-foreground">
            <p className="font-semibold">Common Thicknesses:</p>
            <p>1/4", 3/8", 1/2", 5/8", 3/4", 1" (plywood and MDF available in these thicknesses)</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
