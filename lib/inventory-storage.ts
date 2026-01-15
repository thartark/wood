export interface InventoryItem {
  id: string
  type: "lumber" | "sheet" | "hardware"
  species?: string
  thickness?: string
  width?: string
  length: number
  quantity: number
  location: string
  costPerUnit: number
  dateAdded: string
  notes?: string
  allocated: boolean
  projectId?: string
}

export function getInventory(): InventoryItem[] {
  if (typeof window === "undefined") return []
  const stored = localStorage.getItem("inventory")
  return stored ? JSON.parse(stored) : []
}

export function saveInventory(inventory: InventoryItem[]): void {
  if (typeof window === "undefined") return
  localStorage.setItem("inventory", JSON.stringify(inventory))
}

export function addInventoryItem(item: Omit<InventoryItem, "id" | "dateAdded">): InventoryItem {
  const inventory = getInventory()
  const newItem: InventoryItem = {
    ...item,
    id: Date.now().toString(),
    dateAdded: new Date().toISOString(),
  }
  inventory.push(newItem)
  saveInventory(inventory)
  return newItem
}

export function updateInventoryItem(id: string, updates: Partial<InventoryItem>): void {
  const inventory = getInventory()
  const index = inventory.findIndex((item) => item.id === id)
  if (index !== -1) {
    inventory[index] = { ...inventory[index], ...updates }
    saveInventory(inventory)
  }
}

export function deleteInventoryItem(id: string): void {
  const inventory = getInventory()
  const filtered = inventory.filter((item) => item.id !== id)
  saveInventory(filtered)
}

export function getInventoryByType(type: InventoryItem["type"]): InventoryItem[] {
  return getInventory().filter((item) => item.type === type)
}

export function getTotalInventoryValue(): number {
  const inventory = getInventory()
  return inventory.reduce((sum, item) => sum + item.costPerUnit * item.quantity, 0)
}

export function getLowStockItems(threshold = 2): InventoryItem[] {
  return getInventory().filter((item) => item.quantity <= threshold && !item.allocated)
}
