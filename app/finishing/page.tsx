import { Navigation } from "@/components/navigation"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { FinishEstimator } from "@/components/finishing/finish-estimator"
import { SandingEstimator } from "@/components/finishing/sanding-estimator"

export default function FinishingPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">Finishing Materials Estimator</h1>
          <p className="mt-2 text-lg text-muted-foreground">
            Calculate quantities of stain, finish, and sanding materials needed
          </p>
        </div>

        <Tabs defaultValue="finish" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="finish">Stain & Finish</TabsTrigger>
            <TabsTrigger value="sanding">Sanding Materials</TabsTrigger>
          </TabsList>

          <TabsContent value="finish">
            <FinishEstimator />
          </TabsContent>

          <TabsContent value="sanding">
            <SandingEstimator />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
