export interface Tool {
  id: string
  name: string
  category: "power" | "hand" | "measuring" | "clamping" | "sharpening" | "other"
  brand: string
  model: string
  purchaseDate: string
  purchasePrice: number
  location: string
  condition: "excellent" | "good" | "fair" | "needs-repair" | "retired"
  lastMaintenance?: string
  nextMaintenance?: string
  maintenanceNotes: string
  serialNumber?: string
  warrantyExpires?: string
  notes: string
  createdAt: string
}

const STORAGE_KEY = "woodworking_tools"

export function getTools(): Tool[] {
  if (typeof window === "undefined") return []
  const stored = localStorage.getItem(STORAGE_KEY)
  return stored ? JSON.parse(stored) : []
}

export function saveTool(tool: Tool): void {
  const tools = getTools()
  const index = tools.findIndex((t) => t.id === tool.id)

  if (index >= 0) {
    tools[index] = tool
  } else {
    tools.push(tool)
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(tools))
}

export function deleteTool(id: string): void {
  const tools = getTools().filter((t) => t.id !== id)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tools))
}

export function getToolsDueMaintenance(): Tool[] {
  const tools = getTools()
  const today = new Date()

  return tools.filter((tool) => {
    if (!tool.nextMaintenance) return false
    const nextDate = new Date(tool.nextMaintenance)
    const daysUntil = Math.floor((nextDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))
    return daysUntil <= 30 && daysUntil >= 0
  })
}
