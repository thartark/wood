"use client"

import { Navigation } from "@/components/navigation"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { LaborEstimator } from "@/components/estimator/labor-estimator"
import { ProjectCostCalculator } from "@/components/estimator/project-cost-calculator"
import { TimelineVisualizer } from "@/components/estimator/timeline-visualizer"

export default function EstimatorPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">Cost & Timeline Estimator</h1>
          <p className="mt-2 text-lg text-muted-foreground">
            Estimate labor time, project costs, and visualize timelines
          </p>
        </div>

        <Tabs defaultValue="labor" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="labor">Labor Time</TabsTrigger>
            <TabsTrigger value="cost">Project Cost</TabsTrigger>
            <TabsTrigger value="timeline">Timeline</TabsTrigger>
          </TabsList>

          <TabsContent value="labor">
            <LaborEstimator />
          </TabsContent>

          <TabsContent value="cost">
            <ProjectCostCalculator />
          </TabsContent>

          <TabsContent value="timeline">
            <TimelineVisualizer />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
