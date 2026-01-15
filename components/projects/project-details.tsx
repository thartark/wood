"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Edit, Trash2 } from "lucide-react"
import { getProject, deleteProject, type Project } from "@/lib/project-storage"
import { BOMTab } from "./tabs/bom-tab"
import { TimelineTab } from "./tabs/timeline-tab"
import { PhotosTab } from "./tabs/photos-tab"
import { NotesTab } from "./tabs/notes-tab"
import { OverviewTab } from "./tabs/overview-tab"

interface ProjectDetailsProps {
  projectId: string
}

export function ProjectDetails({ projectId }: ProjectDetailsProps) {
  const router = useRouter()
  const [project, setProject] = useState<Project | null>(null)

  useEffect(() => {
    const loadProject = () => {
      const p = getProject(projectId)
      if (p) {
        setProject(p)
      } else {
        router.push("/projects")
      }
    }
    loadProject()
  }, [projectId, router])

  const refreshProject = () => {
    const p = getProject(projectId)
    if (p) {
      setProject(p)
    }
  }

  const handleDelete = () => {
    if (confirm("Are you sure you want to delete this project? This action cannot be undone.")) {
      deleteProject(projectId)
      router.push("/projects")
    }
  }

  if (!project) {
    return <div>Loading...</div>
  }

  const getStatusColor = (status: Project["status"]) => {
    switch (status) {
      case "planning":
        return "bg-muted text-muted-foreground"
      case "in-progress":
        return "bg-primary text-primary-foreground"
      case "completed":
        return "bg-accent text-accent-foreground"
      case "on-hold":
        return "bg-destructive/10 text-destructive"
    }
  }

  const getStatusLabel = (status: Project["status"]) => {
    return status
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ")
  }

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" onClick={() => router.push("/projects")}>
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-foreground">{project.name}</h1>
              <p className="text-muted-foreground">{project.description}</p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Badge className={getStatusColor(project.status)}>{getStatusLabel(project.status)}</Badge>
          <Button variant="outline" size="icon">
            <Edit className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="icon" onClick={handleDelete}>
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="bom">BOM</TabsTrigger>
          <TabsTrigger value="timeline">Timeline</TabsTrigger>
          <TabsTrigger value="photos">Photos</TabsTrigger>
          <TabsTrigger value="notes">Notes</TabsTrigger>
        </TabsList>

        <TabsContent value="overview">
          <OverviewTab project={project} onRefresh={refreshProject} />
        </TabsContent>

        <TabsContent value="bom">
          <BOMTab project={project} onRefresh={refreshProject} />
        </TabsContent>

        <TabsContent value="timeline">
          <TimelineTab project={project} onRefresh={refreshProject} />
        </TabsContent>

        <TabsContent value="photos">
          <PhotosTab project={project} onRefresh={refreshProject} />
        </TabsContent>

        <TabsContent value="notes">
          <NotesTab project={project} onRefresh={refreshProject} />
        </TabsContent>
      </Tabs>
    </div>
  )
}
