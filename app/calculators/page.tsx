import { Navigation } from "@/components/navigation"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { MiterCalculator } from "@/components/calculators/miter-calculator"
import { CompoundAngleCalculator } from "@/components/calculators/compound-angle-calculator"
import { CrownMoldingCalculator } from "@/components/calculators/crown-molding-calculator"
import { PolygonCalculator } from "@/components/calculators/polygon-calculator"
import { StairCalculator } from "@/components/calculators/stair-calculator"
import { BraceCalculator } from "@/components/calculators/brace-calculator"
import { TaperCalculator } from "@/components/calculators/taper-calculator"
import { CircularArcCalculator } from "@/components/calculators/circular-arc-calculator"
import { SegmentedCurveCalculator } from "@/components/calculators/segmented-curve-calculator"
import { PyramidCalculator } from "@/components/calculators/pyramid-calculator"
import { FrustumCalculator } from "@/components/calculators/frustum-calculator"
import { SegmentedTurningCalculator } from "@/components/calculators/segmented-turning-calculator"
import { ComplexMiterCalculator } from "@/components/calculators/complex-miter-calculator"
import { RoomCornerCalculator } from "@/components/calculators/room-corner-calculator"
import { BayWindowCalculator } from "@/components/calculators/bay-window-calculator"
import { KerfCompensationCalculator } from "@/components/calculators/kerf-compensation-calculator"
import { WoodMovementCalculator } from "@/components/calculators/wood-movement-calculator"

export default function CalculatorsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">Angle & Cut Calculators</h1>
          <p className="mt-2 text-lg text-muted-foreground">
            Precision calculators for accurate woodworking measurements
          </p>
        </div>

        <Tabs defaultValue="miter" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 lg:w-auto lg:inline-grid lg:grid-cols-12">
            <TabsTrigger value="miter">Miter</TabsTrigger>
            <TabsTrigger value="complex-miter">Complex</TabsTrigger>
            <TabsTrigger value="compound">Compound</TabsTrigger>
            <TabsTrigger value="crown">Crown</TabsTrigger>
            <TabsTrigger value="polygon">Polygon</TabsTrigger>
            <TabsTrigger value="room">Room</TabsTrigger>
            <TabsTrigger value="bay">Bay Window</TabsTrigger>
            <TabsTrigger value="stair">Stairs</TabsTrigger>
            <TabsTrigger value="brace">Bracing</TabsTrigger>
            <TabsTrigger value="taper">Taper</TabsTrigger>
            <TabsTrigger value="arc">Arc</TabsTrigger>
            <TabsTrigger value="segments">Segments</TabsTrigger>
            <TabsTrigger value="pyramid">Pyramid</TabsTrigger>
            <TabsTrigger value="frustum">Frustum</TabsTrigger>
            <TabsTrigger value="turning">Turning</TabsTrigger>
            <TabsTrigger value="kerf">Kerf</TabsTrigger>
            <TabsTrigger value="movement">Movement</TabsTrigger>
          </TabsList>

          <TabsContent value="miter">
            <MiterCalculator />
          </TabsContent>

          <TabsContent value="complex-miter">
            <ComplexMiterCalculator />
          </TabsContent>

          <TabsContent value="compound">
            <CompoundAngleCalculator />
          </TabsContent>

          <TabsContent value="crown">
            <CrownMoldingCalculator />
          </TabsContent>

          <TabsContent value="polygon">
            <PolygonCalculator />
          </TabsContent>

          <TabsContent value="room">
            <RoomCornerCalculator />
          </TabsContent>

          <TabsContent value="bay">
            <BayWindowCalculator />
          </TabsContent>

          <TabsContent value="stair">
            <StairCalculator />
          </TabsContent>

          <TabsContent value="brace">
            <BraceCalculator />
          </TabsContent>

          <TabsContent value="taper">
            <TaperCalculator />
          </TabsContent>

          <TabsContent value="arc">
            <CircularArcCalculator />
          </TabsContent>

          <TabsContent value="segments">
            <SegmentedCurveCalculator />
          </TabsContent>

          <TabsContent value="pyramid">
            <PyramidCalculator />
          </TabsContent>

          <TabsContent value="frustum">
            <FrustumCalculator />
          </TabsContent>

          <TabsContent value="turning">
            <SegmentedTurningCalculator />
          </TabsContent>

          <TabsContent value="kerf">
            <KerfCompensationCalculator />
          </TabsContent>

          <TabsContent value="movement">
            <WoodMovementCalculator />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
