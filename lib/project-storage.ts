export type ProjectStatus = "planning" | "in-progress" | "completed" | "on-hold"

export type BOMItem = {
  id: string
  material: string
  quantity: number
  unit: string
  unitCost: number
  supplier: string
  notes: string
}

export type ProjectPhoto = {
  id: string
  url: string
  caption: string
  timestamp: number
}

export type TimelineEntry = {
  id: string
  date: string
  description: string
  hoursSpent: number
}

export type Project = {
  id: string
  name: string
  description: string
  status: ProjectStatus
  createdAt: number
  updatedAt: number
  startDate: string
  targetCompletionDate: string
  bom: BOMItem[]
  timeline: TimelineEntry[]
  photos: ProjectPhoto[]
  notes: string
  client: string
}

const STORAGE_KEY = "woodcraft_projects"

export function getProjects(): Project[] {
  if (typeof window === "undefined") return []
  const data = localStorage.getItem(STORAGE_KEY)
  return data ? JSON.parse(data) : []
}

export function saveProjects(projects: Project[]): void {
  if (typeof window === "undefined") return
  localStorage.setItem(STORAGE_KEY, JSON.stringify(projects))
}

export function getProject(id: string): Project | undefined {
  return getProjects().find((p) => p.id === id)
}

export function createProject(project: Omit<Project, "id" | "createdAt" | "updatedAt">): Project {
  const projects = getProjects()
  const newProject: Project = {
    ...project,
    id: Date.now().toString(),
    createdAt: Date.now(),
    updatedAt: Date.now(),
  }
  projects.push(newProject)
  saveProjects(projects)
  return newProject
}

export function updateProject(id: string, updates: Partial<Project>): void {
  const projects = getProjects()
  const index = projects.findIndex((p) => p.id === id)
  if (index !== -1) {
    projects[index] = {
      ...projects[index],
      ...updates,
      updatedAt: Date.now(),
    }
    saveProjects(projects)
  }
}

export function deleteProject(id: string): void {
  const projects = getProjects().filter((p) => p.id !== id)
  saveProjects(projects)
}

export function createProjectFromTemplate(template: {
  name: string
  description: string
  cutList: any[]
  hardware: any[]
}): Project {
  const bomItems: BOMItem[] = [
    ...template.cutList.map((item) => ({
      id: Date.now().toString() + Math.random(),
      material: `${item.label} - ${item.material}`,
      quantity: item.quantity,
      unit: "pieces",
      unitCost: 0,
      supplier: "",
      notes: `${item.length}" x ${item.width}" x ${item.thickness}"`,
    })),
    ...template.hardware.map((item) => ({
      id: Date.now().toString() + Math.random(),
      material: item.item,
      quantity: item.quantity,
      unit: "pieces",
      unitCost: 0,
      supplier: "",
      notes: item.notes || "",
    })),
  ]

  return createProject({
    name: template.name,
    description: template.description,
    status: "planning",
    startDate: new Date().toISOString().split("T")[0],
    targetCompletionDate: "",
    bom: bomItems,
    timeline: [],
    photos: [],
    notes: "",
    client: "",
  })
}
