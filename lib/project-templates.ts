export interface ProjectTemplate {
  id: string
  name: string
  category: "cabinets" | "furniture" | "outdoor" | "doors" | "storage"
  description: string
  skillLevel: "beginner" | "intermediate" | "advanced"
  estimatedTime: string
  cutList: {
    label: string
    length: number
    width: number
    thickness: number
    quantity: number
    material: string
  }[]
  hardware: {
    item: string
    quantity: number
    notes?: string
  }[]
  steps: string[]
}

export const projectTemplates: ProjectTemplate[] = [
  {
    id: "base-cabinet",
    name: 'Base Cabinet (30" wide)',
    category: "cabinets",
    description: "Standard kitchen base cabinet with face frame and single door",
    skillLevel: "intermediate",
    estimatedTime: "8-12 hours",
    cutList: [
      { label: "Sides", length: 34.5, width: 23, thickness: 0.75, quantity: 2, material: "Plywood" },
      { label: "Bottom", length: 30, width: 23, thickness: 0.75, quantity: 1, material: "Plywood" },
      { label: "Back", length: 30, width: 34.5, thickness: 0.25, quantity: 1, material: "Plywood" },
      { label: "Face Frame Stiles", length: 34.5, width: 1.5, thickness: 0.75, quantity: 2, material: "Hardwood" },
      { label: "Face Frame Rails", length: 27, width: 1.5, thickness: 0.75, quantity: 2, material: "Hardwood" },
      { label: "Door", length: 28, width: 23, thickness: 0.75, quantity: 1, material: "Hardwood/Ply" },
    ],
    hardware: [
      { item: "European Hinges", quantity: 2, notes: "Overlay style" },
      { item: "Door Pull/Knob", quantity: 1 },
      { item: "Shelf Pins", quantity: 8, notes: "If adding adjustable shelf" },
      { item: 'Wood Screws 1.25"', quantity: 30 },
    ],
    steps: [
      "Cut all plywood parts to size",
      "Create dado joints for bottom panel",
      "Assemble cabinet box with glue and screws",
      "Attach back panel",
      "Build face frame with pocket screws",
      "Attach face frame to cabinet box",
      "Build and hang door",
      "Install hardware and adjust",
    ],
  },
  {
    id: "dining-table",
    name: 'Dining Table (72" x 36")',
    category: "furniture",
    description: "Farmhouse-style dining table with breadboard ends",
    skillLevel: "advanced",
    estimatedTime: "20-30 hours",
    cutList: [
      { label: "Tabletop Boards", length: 72, width: 6, thickness: 1, quantity: 7, material: "Hardwood" },
      { label: "Breadboard Ends", length: 38, width: 4, thickness: 1, quantity: 2, material: "Hardwood" },
      { label: "Legs", length: 28, width: 3.5, thickness: 3.5, quantity: 4, material: "Hardwood" },
      { label: "Aprons (Long)", length: 60, width: 6, thickness: 1, quantity: 2, material: "Hardwood" },
      { label: "Aprons (Short)", length: 24, width: 6, thickness: 1, quantity: 2, material: "Hardwood" },
    ],
    hardware: [
      { item: "Figure-8 Fasteners", quantity: 12, notes: "For attaching top" },
      { item: 'Wood Screws 2.5"', quantity: 16 },
      { item: 'Dowel Pins 3/8"', quantity: 20, notes: "For breadboard ends" },
    ],
    steps: [
      "Mill all lumber to final dimensions",
      "Glue up tabletop panels",
      "Flatten and sand tabletop",
      "Cut mortise and tenon joints for breadboard ends",
      "Attach breadboard ends with floating tenons",
      "Build base with mortise and tenon joinery",
      "Attach top to base with figure-8 fasteners",
      "Final sanding and finishing",
    ],
  },
  {
    id: "bookcase",
    name: 'Bookcase (36" wide x 72" tall)',
    category: "storage",
    description: "Simple hardwood bookcase with adjustable shelves",
    skillLevel: "beginner",
    estimatedTime: "12-16 hours",
    cutList: [
      { label: "Sides", length: 72, width: 12, thickness: 0.75, quantity: 2, material: "Hardwood/Ply" },
      { label: "Fixed Shelves", length: 34.5, width: 11.25, thickness: 0.75, quantity: 2, material: "Hardwood/Ply" },
      {
        label: "Adjustable Shelves",
        length: 34.5,
        width: 11.25,
        thickness: 0.75,
        quantity: 4,
        material: "Hardwood/Ply",
      },
      { label: "Back", length: 36, width: 72, thickness: 0.25, quantity: 1, material: "Plywood" },
      { label: "Face Frame Stiles", length: 72, width: 2, thickness: 0.75, quantity: 2, material: "Hardwood" },
      { label: "Face Frame Rails", length: 32, width: 2, thickness: 0.75, quantity: 3, material: "Hardwood" },
    ],
    hardware: [
      { item: "Shelf Pins", quantity: 32, notes: "5mm brass or metal" },
      { item: 'Wood Screws 1.25"', quantity: 40 },
      { item: 'Brad Nails 1"', quantity: 100, notes: "For back panel" },
    ],
    steps: [
      "Cut all parts to size",
      "Drill shelf pin holes in sides",
      "Assemble case with dado and rabbet joints",
      "Build and attach face frame",
      "Attach back panel",
      "Sand all surfaces",
      "Apply finish",
      "Install adjustable shelves",
    ],
  },
  {
    id: "adirondack-chair",
    name: "Adirondack Chair",
    category: "outdoor",
    description: "Classic outdoor lounge chair with angled back",
    skillLevel: "intermediate",
    estimatedTime: "10-14 hours",
    cutList: [
      { label: "Back Legs", length: 36, width: 5.5, thickness: 1, quantity: 2, material: "Cedar/Pine" },
      { label: "Front Legs", length: 21, width: 3.5, thickness: 1, quantity: 2, material: "Cedar/Pine" },
      { label: "Seat Slats", length: 22, width: 3.5, thickness: 1, quantity: 5, material: "Cedar/Pine" },
      { label: "Back Slats", length: 36, width: 3.5, thickness: 1, quantity: 5, material: "Cedar/Pine" },
      { label: "Arms", length: 30, width: 5.5, thickness: 1, material: "Cedar/Pine", quantity: 2 },
      { label: "Arm Supports", length: 10, width: 3.5, thickness: 1, quantity: 2, material: "Cedar/Pine" },
    ],
    hardware: [
      { item: 'Exterior Wood Screws 2.5"', quantity: 40 },
      { item: 'Exterior Wood Screws 1.5"', quantity: 30 },
      { item: "Waterproof Wood Glue", quantity: 1, notes: "Titebond III or equivalent" },
    ],
    steps: [
      "Cut all pieces using pattern templates",
      "Shape contoured seat and back slats",
      "Assemble back leg frame",
      "Attach seat slats with proper spacing",
      "Install front legs and stretchers",
      "Attach arms and arm supports",
      "Install back slats at proper angle",
      "Sand all edges and surfaces",
      "Apply exterior finish or leave natural",
    ],
  },
  {
    id: "raised-panel-door",
    name: 'Raised Panel Door (30" x 80")',
    category: "doors",
    description: "Interior door with raised panel and cope-and-stick joinery",
    skillLevel: "advanced",
    estimatedTime: "16-20 hours",
    cutList: [
      { label: "Stiles", length: 80, width: 4.5, thickness: 1, quantity: 2, material: "Hardwood" },
      { label: "Top Rail", length: 21, width: 4.5, thickness: 1, quantity: 1, material: "Hardwood" },
      { label: "Bottom Rail", length: 21, width: 9, thickness: 1, quantity: 1, material: "Hardwood" },
      { label: "Middle Rail", length: 21, width: 4.5, thickness: 1, quantity: 1, material: "Hardwood" },
      {
        label: "Raised Panels",
        length: 24,
        width: 18,
        thickness: 0.75,
        quantity: 2,
        material: "Hardwood",
      },
    ],
    hardware: [
      { item: 'Door Hinges 4"', quantity: 3, notes: "Butt hinges or ball bearing" },
      { item: "Door Knob/Lever Set", quantity: 1 },
      { item: "Strike Plate", quantity: 1 },
    ],
    steps: [
      "Select and prepare lumber for grain matching",
      "Cut all frame pieces to length",
      "Mill cope-and-stick profiles on router table",
      "Create raised panel profiles",
      "Test fit all joints dry",
      "Glue up frame with panels floating",
      "Square and clamp assembly",
      "Sand entire door smooth",
      "Hang door and install hardware",
    ],
  },
]

export function getTemplatesByCategory(category: ProjectTemplate["category"]): ProjectTemplate[] {
  return projectTemplates.filter((t) => t.category === category)
}

export function getTemplateById(id: string): ProjectTemplate | undefined {
  return projectTemplates.find((t) => t.id === id)
}
