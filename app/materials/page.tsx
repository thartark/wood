import { Navigation } from "@/components/navigation"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CutListOptimizer } from "@/components/materials/cut-list-optimizer"
import { BoardFeetCalculator } from "@/components/materials/board-feet-calculator"
import { MaterialEstimator } from "@/components/materials/material-estimator"
import { DimensionalLumberOptimizer } from "@/components/materials/dimensional-lumber-optimizer"
import { GrainDirectionOptimizer } from "@/components/materials/grain-direction-optimizer"

export default function MaterialsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">Material Optimization</h1>
          <p className="mt-2 text-lg text-muted-foreground">
            Optimize material usage and reduce waste with precision planning
          </p>
        </div>

        <Tabs defaultValue="cut-list" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 lg:w-auto lg:inline-grid lg:grid-cols-5">
            <TabsTrigger value="cut-list">Sheet Goods</TabsTrigger>
            <TabsTrigger value="lumber">Lumber</TabsTrigger>
            <TabsTrigger value="board-feet">Board Feet</TabsTrigger>
            <TabsTrigger value="estimator">Estimator</TabsTrigger>
            <TabsTrigger value="grain">Grain Match</TabsTrigger>
          </TabsList>

          <TabsContent value="cut-list">
            <CutListOptimizer />
          </TabsContent>

          <TabsContent value="lumber">
            <DimensionalLumberOptimizer />
          </TabsContent>

          <TabsContent value="board-feet">
            <BoardFeetCalculator />
          </TabsContent>

          <TabsContent value="estimator">
            <MaterialEstimator />
          </TabsContent>

          <TabsContent value="grain">
            <GrainDirectionOptimizer />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
