import { Navigation } from "@/components/navigation"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { LumberSizeReference } from "@/components/reference/lumber-size-reference"
import { ScrewPilotHoleReference } from "@/components/reference/screw-pilot-hole-reference"
import { WoodSpeciesReference } from "@/components/reference/wood-species-reference"

export default function ReferencePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">Reference Library</h1>
          <p className="mt-2 text-lg text-muted-foreground">
            Quick reference guides for lumber sizes, fasteners, and wood species
          </p>
        </div>

        <Tabs defaultValue="lumber" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 lg:w-auto lg:inline-grid">
            <TabsTrigger value="lumber">Lumber Sizes</TabsTrigger>
            <TabsTrigger value="screws">Screw Specs</TabsTrigger>
            <TabsTrigger value="wood">Wood Species</TabsTrigger>
          </TabsList>

          <TabsContent value="lumber">
            <LumberSizeReference />
          </TabsContent>

          <TabsContent value="screws">
            <ScrewPilotHoleReference />
          </TabsContent>

          <TabsContent value="wood">
            <WoodSpeciesReference />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
