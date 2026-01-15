import { Navigation } from "@/components/navigation"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { DovetailCalculator } from "@/components/joinery/dovetail-calculator"
import { MortiseTenonCalculator } from "@/components/joinery/mortise-tenon-calculator"
import { BoxJointCalculator } from "@/components/joinery/box-joint-calculator"
import { DowelJointCalculator } from "@/components/joinery/dowel-joint-calculator"

export default function JoineryPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">Joinery Calculators</h1>
          <p className="mt-2 text-muted-foreground">
            Precision calculators for dovetails, mortise and tenon, box joints, and more
          </p>
        </div>

        <Tabs defaultValue="dovetail" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 lg:w-auto lg:grid-cols-4">
            <TabsTrigger value="dovetail">Dovetail</TabsTrigger>
            <TabsTrigger value="mortise-tenon">Mortise & Tenon</TabsTrigger>
            <TabsTrigger value="box-joint">Box Joint</TabsTrigger>
            <TabsTrigger value="dowel">Dowel Joint</TabsTrigger>
          </TabsList>

          <TabsContent value="dovetail">
            <DovetailCalculator />
          </TabsContent>

          <TabsContent value="mortise-tenon">
            <MortiseTenonCalculator />
          </TabsContent>

          <TabsContent value="box-joint">
            <BoxJointCalculator />
          </TabsContent>

          <TabsContent value="dowel">
            <DowelJointCalculator />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
