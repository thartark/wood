import { Navigation } from "@/components/navigation"
import { ProjectList } from "@/components/projects/project-list"

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">Project Management</h1>
          <p className="mt-2 text-lg text-muted-foreground">
            Track your woodworking projects with BOM, timelines, and cost management
          </p>
        </div>

        <ProjectList />
      </main>
    </div>
  )
}
