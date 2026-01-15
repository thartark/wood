import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Trees } from "lucide-react"

export function WoodSpeciesReference() {
  const hardwoods = [
    {
      name: "Red Oak",
      hardness: 1290,
      color: "Light tan to pinkish-brown",
      grain: "Open grain, prominent",
      uses: "Furniture, flooring, cabinets",
      workability: "Good",
    },
    {
      name: "White Oak",
      hardness: 1360,
      color: "Light to medium brown",
      grain: "Closed grain, tight",
      uses: "Furniture, flooring, outdoor",
      workability: "Good",
    },
    {
      name: "Hard Maple",
      hardness: 1450,
      color: "Nearly white to cream",
      grain: "Tight, uniform",
      uses: "Butcher blocks, flooring, instruments",
      workability: "Moderate",
    },
    {
      name: "Cherry",
      hardness: 950,
      color: "Light pink to rich reddish-brown",
      grain: "Fine, straight",
      uses: "Fine furniture, cabinets",
      workability: "Excellent",
    },
    {
      name: "Walnut",
      hardness: 1010,
      color: "Rich chocolate brown",
      grain: "Straight to wavy",
      uses: "Fine furniture, gunstocks",
      workability: "Excellent",
    },
    {
      name: "Ash",
      hardness: 1320,
      color: "Light brown to white",
      grain: "Open, prominent",
      uses: "Tool handles, baseball bats",
      workability: "Good",
    },
    {
      name: "Poplar",
      hardness: 540,
      color: "Cream to greenish",
      grain: "Straight, uniform",
      uses: "Paint-grade projects, utility",
      workability: "Excellent",
    },
  ]

  const softwoods = [
    {
      name: "Eastern White Pine",
      hardness: 380,
      color: "Cream to light brown",
      grain: "Straight, even",
      uses: "Construction, furniture, millwork",
      workability: "Excellent",
    },
    {
      name: "Southern Yellow Pine",
      hardness: 690,
      color: "Yellow to reddish-brown",
      grain: "Prominent grain",
      uses: "Framing, flooring, structural",
      workability: "Good",
    },
    {
      name: "Douglas Fir",
      hardness: 660,
      color: "Light tan to reddish",
      grain: "Straight, visible",
      uses: "Structural, plywood, veneer",
      workability: "Good",
    },
    {
      name: "Western Red Cedar",
      hardness: 350,
      color: "Reddish-brown",
      grain: "Straight, even",
      uses: "Outdoor projects, siding, decking",
      workability: "Excellent",
    },
  ]

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Trees className="h-5 w-5" />
            Hardwood Species Guide
          </CardTitle>
          <CardDescription>
            Common hardwood species with properties and typical uses (Janka hardness scale)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {hardwoods.map((wood, i) => (
              <div key={i} className="rounded-lg border p-4">
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-lg font-semibold">{wood.name}</h3>
                  <Badge variant="secondary">{wood.hardness} lbf</Badge>
                </div>
                <div className="grid gap-2 text-sm sm:grid-cols-2">
                  <div>
                    <span className="font-medium text-muted-foreground">Color: </span>
                    <span>{wood.color}</span>
                  </div>
                  <div>
                    <span className="font-medium text-muted-foreground">Grain: </span>
                    <span>{wood.grain}</span>
                  </div>
                  <div>
                    <span className="font-medium text-muted-foreground">Workability: </span>
                    <span>{wood.workability}</span>
                  </div>
                  <div className="sm:col-span-2">
                    <span className="font-medium text-muted-foreground">Common Uses: </span>
                    <span>{wood.uses}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Softwood Species Guide</CardTitle>
          <CardDescription>Common softwood species for construction and general woodworking</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {softwoods.map((wood, i) => (
              <div key={i} className="rounded-lg border p-4">
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-lg font-semibold">{wood.name}</h3>
                  <Badge variant="outline">{wood.hardness} lbf</Badge>
                </div>
                <div className="grid gap-2 text-sm sm:grid-cols-2">
                  <div>
                    <span className="font-medium text-muted-foreground">Color: </span>
                    <span>{wood.color}</span>
                  </div>
                  <div>
                    <span className="font-medium text-muted-foreground">Grain: </span>
                    <span>{wood.grain}</span>
                  </div>
                  <div>
                    <span className="font-medium text-muted-foreground">Workability: </span>
                    <span>{wood.workability}</span>
                  </div>
                  <div className="sm:col-span-2">
                    <span className="font-medium text-muted-foreground">Common Uses: </span>
                    <span>{wood.uses}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Janka Hardness Scale</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 text-sm text-muted-foreground">
            <p>
              The Janka hardness test measures the force required to embed an 11.28mm steel ball halfway into a sample
              of wood.
            </p>
            <p className="font-semibold">General Guidelines:</p>
            <ul className="ml-4 list-disc space-y-1">
              <li>Below 700 lbf: Very soft, easy to dent (best for paint-grade or non-flooring uses)</li>
              <li>700-1000 lbf: Soft to medium (suitable for furniture, some flooring)</li>
              <li>1000-1500 lbf: Hard (excellent for flooring, high-use furniture)</li>
              <li>Above 1500 lbf: Very hard (ideal for high-traffic flooring, can be hard to work)</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
