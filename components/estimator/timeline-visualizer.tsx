"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Plus, Trash2 } from "lucide-react"

interface Task {
  id: string
  name: string
  duration: number
  dependencies: string[]
}

export function TimelineVisualizer() {
  const [tasks, setTasks] = useState<Task[]>([
    { id: "1", name: "Material Acquisition", duration: 2, dependencies: [] },
    { id: "2", name: "Milling & Prep", duration: 4, dependencies: ["1"] },
    { id: "3", name: "Cutting Parts", duration: 6, dependencies: ["2"] },
    { id: "4", name: "Joinery", duration: 8, dependencies: ["3"] },
    { id: "5", name: "Assembly", duration: 6, dependencies: ["4"] },
    { id: "6", name: "Sanding", duration: 4, dependencies: ["5"] },
    { id: "7", name: "Finishing", duration: 12, dependencies: ["6"] },
    { id: "8", name: "Hardware Install", duration: 2, dependencies: ["7"] },
  ])

  const addTask = () => {
    setTasks([...tasks, { id: Date.now().toString(), name: "New Task", duration: 4, dependencies: [] }])
  }

  const removeTask = (id: string) => {
    setTasks(tasks.filter((t) => t.id !== id))
  }

  const updateTask = (id: string, field: keyof Task, value: any) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, [field]: value } : t)))
  }

  const calculateTimeline = () => {
    const taskMap = new Map(tasks.map((t) => [t.id, { ...t, startDay: 0, endDay: 0 }]))

    // Calculate start and end days based on dependencies
    const calculateDays = (taskId: string, visited = new Set<string>()): number => {
      if (visited.has(taskId)) return 0
      visited.add(taskId)

      const task = taskMap.get(taskId)
      if (!task) return 0

      if (task.dependencies.length === 0) {
        task.startDay = 0
        task.endDay = task.duration
        return task.duration
      }

      let maxEndDay = 0
      for (const depId of task.dependencies) {
        const depEndDay = calculateDays(depId, visited)
        maxEndDay = Math.max(maxEndDay, depEndDay)
      }

      task.startDay = maxEndDay
      task.endDay = maxEndDay + task.duration
      return task.endDay
    }

    tasks.forEach((task) => calculateDays(task.id))

    const totalDays = Math.max(...Array.from(taskMap.values()).map((t) => t.endDay))

    return {
      tasks: Array.from(taskMap.values()),
      totalDays,
    }
  }

  const timeline = calculateTimeline()

  return (
    <Card>
      <CardHeader>
        <CardTitle>Project Timeline Visualizer</CardTitle>
        <CardDescription>Plan project phases with task dependencies (simplified Gantt chart)</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <Label>Project Tasks</Label>
            <Button onClick={addTask} size="sm" variant="outline">
              <Plus className="mr-2 h-4 w-4" />
              Add Task
            </Button>
          </div>

          <div className="space-y-2">
            {tasks.map((task) => (
              <div key={task.id} className="flex items-center gap-2">
                <Input
                  placeholder="Task name"
                  value={task.name}
                  onChange={(e) => updateTask(task.id, "name", e.target.value)}
                  className="flex-1"
                />
                <Input
                  type="number"
                  placeholder="Days"
                  value={task.duration}
                  onChange={(e) => updateTask(task.id, "duration", Number.parseInt(e.target.value) || 0)}
                  className="w-24"
                  step="1"
                  min="0"
                />
                <Button variant="ghost" size="icon" onClick={() => removeTask(task.id)} disabled={tasks.length === 1}>
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4 rounded-lg border bg-muted/50 p-4">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold">Timeline Overview</h3>
            <span className="text-sm text-muted-foreground">Total: {timeline.totalDays} days</span>
          </div>

          <div className="space-y-2">
            {timeline.tasks.map((task) => {
              const startPercent = (task.startDay / timeline.totalDays) * 100
              const widthPercent = (task.duration / timeline.totalDays) * 100

              return (
                <div key={task.id} className="space-y-1">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium">{task.name}</span>
                    <span className="text-muted-foreground">
                      Day {task.startDay} - {task.endDay} ({task.duration} days)
                    </span>
                  </div>
                  <div className="relative h-8 w-full rounded bg-muted">
                    <div
                      className="absolute top-0 h-full rounded bg-primary"
                      style={{
                        left: `${startPercent}%`,
                        width: `${widthPercent}%`,
                      }}
                    />
                  </div>
                </div>
              )
            })}
          </div>

          <div className="space-y-2 border-t pt-3">
            <h4 className="text-sm font-medium">Timeline Summary</h4>
            <div className="grid gap-2 md:grid-cols-3">
              <div className="rounded border bg-background p-2 text-center">
                <p className="text-xs text-muted-foreground">Total Tasks</p>
                <p className="text-lg font-bold">{tasks.length}</p>
              </div>
              <div className="rounded border bg-background p-2 text-center">
                <p className="text-xs text-muted-foreground">Total Days</p>
                <p className="text-lg font-bold">{timeline.totalDays}</p>
              </div>
              <div className="rounded border bg-background p-2 text-center">
                <p className="text-xs text-muted-foreground">Weeks</p>
                <p className="text-lg font-bold">{(timeline.totalDays / 7).toFixed(1)}</p>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
