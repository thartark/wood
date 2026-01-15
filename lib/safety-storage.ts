export interface SafetyChecklist {
  id: string
  name: string
  task: string
  items: SafetyItem[]
  createdAt: string
  completedAt?: string
}

export interface SafetyItem {
  id: string
  category: "ppe" | "tool-check" | "workspace" | "procedure" | "emergency"
  item: string
  checked: boolean
}

const STORAGE_KEY = "woodworking_safety_checklists"

export function getChecklists(): SafetyChecklist[] {
  if (typeof window === "undefined") return []
  const stored = localStorage.getItem(STORAGE_KEY)
  return stored ? JSON.parse(stored) : []
}

export function saveChecklist(checklist: SafetyChecklist): void {
  const checklists = getChecklists()
  const index = checklists.findIndex((c) => c.id === checklist.id)

  if (index >= 0) {
    checklists[index] = checklist
  } else {
    checklists.push(checklist)
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(checklists))
}

export function deleteChecklist(id: string): void {
  const checklists = getChecklists().filter((c) => c.id !== id)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(checklists))
}

export const SAFETY_TEMPLATES = {
  "Table Saw": [
    { category: "ppe", item: "Safety glasses with side shields worn" },
    { category: "ppe", item: "Hearing protection in place" },
    { category: "ppe", item: "No loose clothing or jewelry" },
    { category: "ppe", item: "Long hair tied back" },
    { category: "tool-check", item: "Blade guard in position and functioning" },
    { category: "tool-check", item: "Riving knife properly installed" },
    { category: "tool-check", item: "Blade is sharp and appropriate for material" },
    { category: "tool-check", item: "Fence is parallel to blade" },
    { category: "tool-check", item: "Miter gauge moves smoothly" },
    { category: "workspace", item: "Work area is clean and well-lit" },
    { category: "workspace", item: "Floor is dry and free of debris" },
    { category: "workspace", item: "Push sticks/push blocks readily available" },
    { category: "procedure", item: "Power disconnected when changing blades" },
    { category: "procedure", item: "Allow blade to reach full speed before cutting" },
    { category: "procedure", item: "Never reach over or behind blade" },
    { category: "procedure", item: "Use appropriate hold-downs for narrow pieces" },
    { category: "emergency", item: "Emergency stop accessible" },
    { category: "emergency", item: "First aid kit location known" },
  ],
  Router: [
    { category: "ppe", item: "Safety glasses with side shields worn" },
    { category: "ppe", item: "Hearing protection in place" },
    { category: "ppe", item: "Dust mask or respirator worn" },
    { category: "tool-check", item: "Bit is sharp and securely fastened" },
    { category: "tool-check", item: "Bit extension is minimal (1/4 inch or less beyond collet)" },
    { category: "tool-check", item: "Base plate secure and flat" },
    { category: "workspace", item: "Work is securely clamped" },
    { category: "workspace", item: "Clear path for router movement" },
    { category: "procedure", item: "Router is unplugged when changing bits" },
    { category: "procedure", item: "Feed against bit rotation" },
    { category: "procedure", item: "Multiple passes planned for deep cuts" },
    { category: "emergency", item: "Emergency power disconnect accessible" },
  ],
  Jointer: [
    { category: "ppe", item: "Safety glasses worn" },
    { category: "ppe", item: "Hearing protection in place" },
    { category: "ppe", item: "No gloves (catch hazard)" },
    { category: "tool-check", item: "Guard in place and functioning" },
    { category: "tool-check", item: "Knives are sharp and properly set" },
    { category: "tool-check", item: "Fence is square and secure" },
    { category: "workspace", item: "Work area is clear" },
    { category: "procedure", item: "Keep hands at least 6 inches from cutterhead" },
    { category: "procedure", item: "Use push blocks for pieces under 12 inches" },
    { category: "procedure", item: "Never joint pieces shorter than 12 inches" },
    { category: "procedure", item: "Feed with grain when possible" },
    { category: "emergency", item: "Know location of power disconnect" },
  ],
  Planer: [
    { category: "ppe", item: "Safety glasses worn" },
    { category: "ppe", item: "Hearing protection in place" },
    { category: "tool-check", item: "Knives are sharp and balanced" },
    { category: "tool-check", item: "Feed rollers functioning properly" },
    { category: "workspace", item: "Outfeed supported or clear" },
    { category: "procedure", item: "Maximum cut depth not exceeded (1/16 inch typical)" },
    { category: "procedure", item: "Never plane pieces shorter than 12 inches" },
    { category: "procedure", item: "Keep hands away from infeed/outfeed during operation" },
    { category: "emergency", item: "Emergency stop accessible" },
  ],
  "Miter Saw": [
    { category: "ppe", item: "Safety glasses worn" },
    { category: "ppe", item: "Hearing protection in place" },
    { category: "tool-check", item: "Blade guard functioning" },
    { category: "tool-check", item: "Blade is appropriate for material" },
    { category: "tool-check", item: "Fence is secure" },
    { category: "workspace", item: "Work is supported on both sides" },
    { category: "workspace", item: "Work area is clear" },
    { category: "procedure", item: "Work is clamped or held firmly" },
    { category: "procedure", item: "Allow blade to stop before raising" },
    { category: "procedure", item: "Never cross hands over blade path" },
    { category: "emergency", item: "Power switch accessible" },
  ],
  "Band Saw": [
    { category: "ppe", item: "Safety glasses worn" },
    { category: "ppe", item: "Hearing protection in place" },
    { category: "tool-check", item: "Blade is sharp and proper width for cut" },
    { category: "tool-check", item: "Blade tension is correct" },
    { category: "tool-check", item: "Upper and lower guides adjusted" },
    { category: "tool-check", item: "Upper guard 1/4 inch above work" },
    { category: "workspace", item: "Table is clear" },
    { category: "procedure", item: "Allow blade to reach full speed" },
    { category: "procedure", item: "Feed at steady, controlled rate" },
    { category: "procedure", item: "Don't force work into blade" },
    { category: "emergency", item: "Know how to stop machine quickly" },
  ],
  Lathe: [
    { category: "ppe", item: "Face shield worn (not just safety glasses)" },
    { category: "ppe", item: "No loose clothing or jewelry" },
    { category: "ppe", item: "Long sleeves rolled above elbows" },
    { category: "tool-check", item: "Work is securely mounted" },
    { category: "tool-check", item: "Tool rest 1/8 inch from work" },
    { category: "tool-check", item: "Rotate work by hand to check clearance" },
    { category: "workspace", item: "Area behind lathe is clear" },
    { category: "procedure", item: "Start at lowest speed for rough work" },
    { category: "procedure", item: "Keep tool rest adjusted close to work" },
    { category: "procedure", item: "Always cut from center toward ends on spindle work" },
    { category: "emergency", item: "Emergency stop accessible" },
  ],
  "Drill Press": [
    { category: "ppe", item: "Safety glasses worn" },
    { category: "ppe", item: "No gloves (catch hazard)" },
    { category: "tool-check", item: "Bit is sharp and properly secured" },
    { category: "tool-check", item: "Chuck key removed" },
    { category: "workspace", item: "Work is clamped to table" },
    { category: "workspace", item: "Backing board used to prevent tear-out" },
    { category: "procedure", item: "Appropriate speed for bit and material" },
    { category: "procedure", item: "Allow bit to reach full speed" },
    { category: "procedure", item: "Retract bit frequently to clear chips" },
    { category: "emergency", item: "Power switch accessible" },
  ],
  "Hand Tools": [
    { category: "ppe", item: "Safety glasses worn" },
    { category: "ppe", item: "Gloves if appropriate for task" },
    { category: "tool-check", item: "Tools are sharp and in good condition" },
    { category: "tool-check", item: "Handles are secure and not split" },
    { category: "workspace", item: "Work is securely clamped" },
    { category: "workspace", item: "Adequate lighting" },
    { category: "procedure", item: "Cut away from body" },
    { category: "procedure", item: "Keep hands behind cutting edge" },
    { category: "procedure", item: "Use proper tool for the job" },
    { category: "emergency", item: "First aid kit location known" },
  ],
  Finishing: [
    { category: "ppe", item: "Respirator appropriate for finish type" },
    { category: "ppe", item: "Safety glasses worn" },
    { category: "ppe", item: "Nitrile or similar gloves" },
    { category: "ppe", item: "Long sleeves and pants" },
    { category: "workspace", item: "Adequate ventilation (exhaust fan if possible)" },
    { category: "workspace", item: "No open flames or sparks" },
    { category: "workspace", item: "Floor protected with drop cloths" },
    { category: "procedure", item: "Read and follow manufacturer instructions" },
    { category: "procedure", item: "Test finish on scrap wood first" },
    { category: "procedure", item: "Proper disposal method for rags (water or sealed metal can)" },
    { category: "emergency", item: "Fire extinguisher accessible" },
    { category: "emergency", item: "Know location of emergency eye wash" },
  ],
} as const

export type TaskType = keyof typeof SAFETY_TEMPLATES
