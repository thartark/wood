import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Calculator, Package, FolderKanban, Ruler, Triangle, Layers, Clock } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main>
        {/* Hero Section */}
        <section className="border-b border-border bg-card">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
                Professional Woodworking Management Platform
              </h1>
              <p className="mt-6 text-pretty text-lg leading-relaxed text-muted-foreground">
                Precision tools for angle calculations, material optimization, and project management. Built for
                professional woodworkers who demand accuracy and efficiency.
              </p>
              <div className="mt-10 flex items-center justify-center gap-4">
                <Link href="/calculators">
                  <Button size="lg" className="gap-2">
                    <Calculator className="h-5 w-5" />
                    Start Calculating
                  </Button>
                </Link>
                <Link href="/projects">
                  <Button size="lg" variant="outline" className="gap-2 bg-transparent">
                    <FolderKanban className="h-5 w-5" />
                    View Projects
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold text-foreground">Everything You Need to Build Better</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Comprehensive tools designed for professional woodworking
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {/* Angle Calculators */}
            <Card className="group transition-shadow hover:shadow-lg">
              <CardHeader>
                <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Triangle className="h-6 w-6" />
                </div>
                <CardTitle>Angle & Cut Calculators</CardTitle>
                <CardDescription>
                  Precision calculators for miter angles, compound angles, crown molding, and polygon cuts
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Link href="/calculators">
                  <Button variant="outline" className="w-full bg-transparent">
                    Open Calculators
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Material Optimization */}
            <Card className="group transition-shadow hover:shadow-lg">
              <CardHeader>
                <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10 text-accent">
                  <Layers className="h-6 w-6" />
                </div>
                <CardTitle>Material Optimization</CardTitle>
                <CardDescription>
                  Cut list optimizer, board feet calculator, and waste minimization tools
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Link href="/materials">
                  <Button variant="outline" className="w-full bg-transparent">
                    Optimize Materials
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Project Management */}
            <Card className="group transition-shadow hover:shadow-lg">
              <CardHeader>
                <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-chart-2/10 text-chart-2">
                  <FolderKanban className="h-6 w-6" />
                </div>
                <CardTitle>Project Management</CardTitle>
                <CardDescription>
                  Track projects with BOM, timelines, cost tracking, and photo documentation
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Link href="/projects">
                  <Button variant="outline" className="w-full bg-transparent">
                    Manage Projects
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Quick Stats Cards */}
            <Card className="group transition-shadow hover:shadow-lg">
              <CardHeader>
                <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                  <Ruler className="h-6 w-6" />
                </div>
                <CardTitle>Precision Measurements</CardTitle>
                <CardDescription>Imperial and metric unit support with high precision calculations</CardDescription>
              </CardHeader>
              <CardContent>
                <Link href="/reference">
                  <Button variant="outline" className="w-full bg-transparent">
                    View References
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="group transition-shadow hover:shadow-lg">
              <CardHeader>
                <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                  <Package className="h-6 w-6" />
                </div>
                <CardTitle>Material Library</CardTitle>
                <CardDescription>Comprehensive database of lumber dimensions and properties</CardDescription>
              </CardHeader>
              <CardContent>
                <Link href="/inventory">
                  <Button variant="outline" className="w-full bg-transparent">
                    Manage Inventory
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="group transition-shadow hover:shadow-lg">
              <CardHeader>
                <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                  <Clock className="h-6 w-6" />
                </div>
                <CardTitle>Save Time</CardTitle>
                <CardDescription>Reduce calculation time and eliminate costly measurement errors</CardDescription>
              </CardHeader>
              <CardContent>
                <Link href="/templates">
                  <Button variant="outline" className="w-full bg-transparent">
                    Browse Templates
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* CTA Section */}
        <section className="border-t border-border bg-muted/30">
          <div className="mx-auto max-w-7xl px-4 py-16 text-center sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-foreground">Ready to Build with Precision?</h2>
            <p className="mt-4 text-lg text-muted-foreground">Start using professional-grade woodworking tools today</p>
            <div className="mt-8">
              <Link href="/calculators">
                <Button size="lg" className="gap-2">
                  <Calculator className="h-5 w-5" />
                  Get Started
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <p className="text-center text-sm text-muted-foreground">
            WoodCraft Pro - Professional Woodworking Management Platform
          </p>
        </div>
      </footer>
    </div>
  )
}
