import { Navigation } from "@/components/navigation"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { HingeCalculator } from "@/components/hardware/hinge-calculator"
import { DrawerSlideCalculator } from "@/components/hardware/drawer-slide-calculator"
import { ScrewCalculator } from "@/components/hardware/screw-calculator"

export default function HardwarePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">Hardware & Fastener Calculators</h1>
          <p className="mt-2 text-lg text-muted-foreground">
            Calculate hardware requirements for cabinets, drawers, and joinery
          </p>
        </div>

        <Tabs defaultValue="hinges" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="hinges">Hinges</TabsTrigger>
            <TabsTrigger value="slides">Drawer Slides</TabsTrigger>
            <TabsTrigger value="screws">Screws & Fasteners</TabsTrigger>
          </TabsList>

          <TabsContent value="hinges">
            <HingeCalculator />
          </TabsContent>

          <TabsContent value="slides">
            <DrawerSlideCalculator />
          </TabsContent>

          <TabsContent value="screws">
            <ScrewCalculator />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
