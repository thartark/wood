"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Plus, Trash2 } from "lucide-react"

interface CutPiece {
  id: string
  length: number
  quantity: number
  label: string
}

interface BoardCut {
  boardLength: number
  cuts: { length: number; label: string }[]
  wasteLength: number
}

export function DimensionalLumberOptimizer() {
  const [pieces, setPieces] = useState<CutPiece[]>([{ id: "1", length: 48, quantity: 4, label: "Legs" }])
  const [boardLengths, setBoardLengths] = useState<number[]>([96, 120, 144, 192])
  const [selectedBoardLengths, setSelectedBoardLengths] = useState<string>("96,120,144")
  const [kerf, setKerf] = useState("0.125")
  const [endBuffer, setEndBuffer] = useState("1")

  const addPiece = () => {
    setPieces([...pieces, { id: Date.now().toString(), length: 24, quantity: 1, label: `Part ${pieces.length + 1}` }])
  }

  const removePiece = (id: string) => {
    setPieces(pieces.filter((p) => p.id !== id))
  }

  const updatePiece = (id: string, field: keyof CutPiece, value: string | number) => {
    setPieces(pieces.map((p) => (p.id === id ? { ...p, [field]: value } : p)))
  }

  const optimizeCuts = (): { solution: BoardCut[]; totalWaste: number; totalBoards: number; efficiency: number } => {
    const kerfValue = Number.parseFloat(kerf) || 0.125
    const buffer = Number.parseFloat(endBuffer) || 1
    const availableLengths = selectedBoardLengths
      .split(",")
      .map((l) => Number.parseFloat(l.trim()))
      .filter((l) => !Number.isNaN(l) && l > 0)
      .sort((a, b) => a - b)

    // Create array of all pieces needed
    const allPieces: { length: number; label: string }[] = []
    pieces.forEach((piece) => {
      for (let i = 0; i < piece.quantity; i++) {
        allPieces.push({ length: piece.length, label: piece.label })
      }
    })

    // Sort pieces by length descending (first-fit decreasing)
    allPieces.sort((a, b) => b.length - a.length)

    const boards: BoardCut[] = []

    // First-fit decreasing algorithm
    for (const piece of allPieces) {
      let placed = false

      // Try to place in existing board
      for (const board of boards) {
        const usedLength = board.cuts.reduce((sum, cut) => sum + cut.length, 0)
        const kerfLoss = board.cuts.length * kerfValue
        const availableLength = board.boardLength - buffer * 2 - usedLength - kerfLoss

        if (availableLength >= piece.length + kerfValue) {
          board.cuts.push(piece)
          board.wasteLength = availableLength - piece.length - kerfValue
          placed = true
          break
        }
      }

      // If not placed, try new board
      if (!placed) {
        let boardUsed = false
        for (const boardLength of availableLengths) {
          const availableLength = boardLength - buffer * 2
          if (availableLength >= piece.length) {
            boards.push({
              boardLength: boardLength,
              cuts: [piece],
              wasteLength: availableLength - piece.length,
            })
            boardUsed = true
            break
          }
        }

        if (!boardUsed) {
          // Use longest available board even if piece doesn't fit (edge case)
          const longestBoard = availableLengths[availableLengths.length - 1]
          boards.push({
            boardLength: longestBoard,
            cuts: [piece],
            wasteLength: 0,
          })
        }
      }
    }

    const totalWaste = boards.reduce((sum, b) => sum + b.wasteLength, 0)
    const totalLength = boards.reduce((sum, b) => sum + b.boardLength, 0)
    const usedLength = totalLength - totalWaste
    const efficiency = totalLength > 0 ? (usedLength / totalLength) * 100 : 0

    return {
      solution: boards,
      totalWaste,
      totalBoards: boards.length,
      efficiency,
    }
  }

  const results = pieces.length > 0 ? optimizeCuts() : null

  return (
    <Card>
      <CardHeader>
        <CardTitle>Dimensional Lumber Optimizer</CardTitle>
        <CardDescription>Optimize cutting plans for standard length boards (8', 10', 12', 16')</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <Label>Cut List</Label>
            <Button onClick={addPiece} size="sm" variant="outline">
              <Plus className="mr-2 h-4 w-4" />
              Add Piece
            </Button>
          </div>

          <div className="space-y-2">
            {pieces.map((piece, index) => (
              <div key={piece.id} className="flex gap-2">
                <Input
                  placeholder="Label"
                  value={piece.label}
                  onChange={(e) => updatePiece(piece.id, "label", e.target.value)}
                  className="w-32"
                />
                <Input
                  type="number"
                  placeholder="Length"
                  value={piece.length}
                  onChange={(e) => updatePiece(piece.id, "length", Number.parseFloat(e.target.value) || 0)}
                  className="w-24"
                  step="0.125"
                />
                <Input
                  type="number"
                  placeholder="Qty"
                  value={piece.quantity}
                  onChange={(e) => updatePiece(piece.id, "quantity", Number.parseInt(e.target.value) || 0)}
                  className="w-20"
                  step="1"
                />
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => removePiece(piece.id)}
                  disabled={pieces.length === 1}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <div className="space-y-2">
            <Label htmlFor="board-lengths">Available Board Lengths (inches)</Label>
            <Input
              id="board-lengths"
              value={selectedBoardLengths}
              onChange={(e) => setSelectedBoardLengths(e.target.value)}
              placeholder="96,120,144,192"
            />
            <p className="text-xs text-muted-foreground">Common: 96 (8'), 120 (10'), 144 (12'), 192 (16')</p>
          </div>
          <div className="space-y-2">
            <Label htmlFor="kerf-lumber">Blade Kerf (inches)</Label>
            <Input id="kerf-lumber" type="number" value={kerf} onChange={(e) => setKerf(e.target.value)} step="0.001" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="end-buffer">End Buffer (inches)</Label>
            <Input
              id="end-buffer"
              type="number"
              value={endBuffer}
              onChange={(e) => setEndBuffer(e.target.value)}
              step="0.5"
            />
            <p className="text-xs text-muted-foreground">Account for snipe, cracks, defects</p>
          </div>
        </div>

        {results && results.solution.length > 0 && (
          <div className="space-y-4 rounded-lg border bg-muted/50 p-4">
            <div className="grid gap-3 md:grid-cols-3">
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">Boards Needed</p>
                <p className="text-2xl font-bold">{results.totalBoards}</p>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">Total Waste</p>
                <p className="text-2xl font-bold">{results.totalWaste.toFixed(1)}"</p>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">Efficiency</p>
                <p className="text-2xl font-bold">{results.efficiency.toFixed(1)}%</p>
              </div>
            </div>

            <div className="space-y-3 border-t pt-4">
              <h4 className="font-medium">Cutting Plan</h4>
              {results.solution.map((board, boardIndex) => (
                <div key={boardIndex} className="rounded border bg-background p-3">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="font-medium">
                      Board {boardIndex + 1} ({board.boardLength}")
                    </span>
                    <span className="text-sm text-muted-foreground">Waste: {board.wasteLength.toFixed(1)}"</span>
                  </div>
                  <div className="space-y-1">
                    {board.cuts.map((cut, cutIndex) => (
                      <div key={cutIndex} className="flex items-center justify-between text-sm">
                        <span>{cut.label}</span>
                        <span className="font-mono">{cut.length.toFixed(2)}"</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
