"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ImageIcon } from "lucide-react"
import type { Project } from "@/lib/project-storage"

interface PhotosTabProps {
  project: Project
  onRefresh: () => void
}

export function PhotosTab({ project }: PhotosTabProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Project Photos</CardTitle>
      </CardHeader>
      <CardContent>
        {project.photos.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {project.photos.map((photo) => (
              <div key={photo.id} className="space-y-2">
                <img
                  src={photo.url || "/placeholder.svg"}
                  alt={photo.caption}
                  className="h-48 w-full rounded-lg object-cover"
                />
                <p className="text-sm text-muted-foreground">{photo.caption}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-12">
            <ImageIcon className="mb-4 h-12 w-12 text-muted-foreground" />
            <p className="text-center text-sm text-muted-foreground">Photo documentation feature coming soon</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
