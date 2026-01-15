import { Navigation } from "@/components/navigation"
import { ProjectDetails } from "@/components/projects/project-details"

export default function ProjectDetailPage({ params }: { params: { id: string } }) {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <ProjectDetails projectId={params.id} />
      </main>
    </div>
  )
}
