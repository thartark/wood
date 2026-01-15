"use client"
import { Navigation } from "@/components/navigation"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { TemplateGrid } from "@/components/templates/template-grid"

export default function TemplatesPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">Project Templates</h1>
          <p className="mt-2 text-lg text-muted-foreground">
            Pre-built templates for common woodworking projects with complete cut lists and instructions
          </p>
        </div>

        <Tabs defaultValue="all" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 lg:w-auto lg:inline-grid lg:grid-cols-6">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="cabinets">Cabinets</TabsTrigger>
            <TabsTrigger value="furniture">Furniture</TabsTrigger>
            <TabsTrigger value="storage">Storage</TabsTrigger>
            <TabsTrigger value="outdoor">Outdoor</TabsTrigger>
            <TabsTrigger value="doors">Doors</TabsTrigger>
          </TabsList>

          <TabsContent value="all">
            <TemplateGrid category="all" />
          </TabsContent>

          <TabsContent value="cabinets">
            <TemplateGrid category="cabinets" />
          </TabsContent>

          <TabsContent value="furniture">
            <TemplateGrid category="furniture" />
          </TabsContent>

          <TabsContent value="storage">
            <TemplateGrid category="storage" />
          </TabsContent>

          <TabsContent value="outdoor">
            <TemplateGrid category="outdoor" />
          </TabsContent>

          <TabsContent value="doors">
            <TemplateGrid category="doors" />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
