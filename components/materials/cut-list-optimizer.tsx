"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Calculator, Plus, Trash2 } from "lucide-react"
import { Badge } from "@/components/ui/badge"

type CutPiece = {
  id: string
  length: number
  quantity: number
}

type OptimizedBoard = {
  boardNumber: number
  cuts: { length: number; position: number }[]
  waste: number
  efficiency: number
}

export function CutListOptimizer() {
  const [stockLength, setStockLength] = useState("96")
  const [sawKerf, setSawKerf] = useState("0.125")
  const [cutPieces, setCutPieces] = useState<CutPiece[]>([{ id: "1", length: 24, quantity: 4 }])
  const [optimizedBoards, setOptimizedBoards] = useState<OptimizedBoard[]>([])

  const addCutPiece = () => {
    const newId = (cutPieces.length + 1).toString()
    setCutPieces([...cutPieces, { id: newId, length: 0, quantity: 1 }])
  }

  const removeCutPiece = (id: string) => {
    setCutPieces(cutPieces.filter((piece) => piece.id !== id))
  }

  const updateCutPiece = (id: string, field: "length" | "quantity", value: number) => {
    setCutPieces(cutPieces.map((piece) => (piece.id === id ? { ...piece, [field]: value } : piece)))
  }

  const optimize = () => {
    const stock = Number.parseFloat(stockLength)
    const kerf = Number.parseFloat(sawKerf)

    if (isNaN(stock) || stock <= 0) {
      alert("Please enter a valid stock length")
      return
    }

    // Expand cut pieces by quantity
    const allCuts: number[] = []
    for (const piece of cutPieces) {
      if (piece.length > 0 && piece.quantity > 0) {
        for (let i = 0; i < piece.quantity; i++) {
          allCuts.push(piece.length)
        }
      }
    }

    if (allCuts.length === 0) {
      alert("Please add at least one cut piece")
      return
    }

    // Sort cuts in descending order (largest first) for better optimization
    allCuts.sort((a, b) => b - a)

    const boards: OptimizedBoard[] = []
    let remainingCuts = [...allCuts]

    let boardNumber = 1
    while (remainingCuts.length > 0) {
      let currentPosition = 0
      const cuts: { length: number; position: number }[] = []

      // First-fit decreasing algorithm
      const cutsToPlace = [...remainingCuts]
      remainingCuts = []

      for (const cutLength of cutsToPlace) {
        const spaceNeeded = currentPosition === 0 ? cutLength : cutLength + kerf

        if (currentPosition + spaceNeeded <= stock) {
          cuts.push({ length: cutLength, position: currentPosition })
          currentPosition += spaceNeeded
        } else {
          remainingCuts.push(cutLength)
        }
      }

      const waste = stock - currentPosition
      const efficiency = ((stock - waste) / stock) * 100

      boards.push({ boardNumber, cuts, waste, efficiency })
      boardNumber++
    }

    setOptimizedBoards(boards)
  }

  const reset = () => {
    setCutPieces([{ id: "1", length: 24, quantity: 4 }])
    setOptimizedBoards([])
  }

  const totalWaste = optimizedBoards.reduce((sum, board) => sum + board.waste, 0)
  const avgEfficiency =
    optimizedBoards.length > 0
      ? optimizedBoards.reduce((sum, board) => sum + board.efficiency, 0) / optimizedBoards.length
      : 0

  return (
    <Card>
      <CardHeader>
        <CardTitle>Cut List Optimizer</CardTitle>
        <CardDescription>Optimize board usage and minimize waste with smart cut planning</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="stock-length">Stock Length (inches)</Label>
              <Input
                id="stock-length"
                type="number"
                value={stockLength}
                onChange={(e) => setStockLength(e.target.value)}
                placeholder="96"
                step="0.125"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="saw-kerf">Saw Kerf (inches)</Label>
              <Input
                id="saw-kerf"
                type="number"
                value={sawKerf}
                onChange={(e) => setSawKerf(e.target.value)}
                placeholder="0.125"
                step="0.001"
              />
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label>Cut Pieces</Label>
              <Button onClick={addCutPiece} size="sm" variant="outline" className="gap-2 bg-transparent">
                <Plus className="h-4 w-4" />
                Add Piece
              </Button>
            </div>

            <div className="space-y-2">
              {cutPieces.map((piece) => (
                <div key={piece.id} className="flex gap-2">
                  <Input
                    type="number"
                    placeholder="Length"
                    value={piece.length || ""}
                    onChange={(e) => updateCutPiece(piece.id, "length", Number.parseFloat(e.target.value))}
                    step="0.125"
                  />
                  <Input
                    type="number"
                    placeholder="Qty"
                    value={piece.quantity}
                    onChange={(e) => updateCutPiece(piece.id, "quantity", Number.parseInt(e.target.value))}
                    min="1"
                    className="w-24"
                  />
                  <Button
                    onClick={() => removeCutPiece(piece.id)}
                    size="icon"
                    variant="ghost"
                    disabled={cutPieces.length === 1}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          </div>

          <div className="flex gap-3">
            <Button onClick={optimize} className="gap-2">
              <Calculator className="h-4 w-4" />
              Optimize
            </Button>
            <Button onClick={reset} variant="outline">
              Reset
            </Button>
          </div>
        </div>

        {optimizedBoards.length > 0 && (
          <div className="space-y-4">
            <div className="rounded-lg border border-border bg-muted/50 p-4">
              <h3 className="mb-3 font-semibold text-foreground">Summary</h3>
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Boards Needed</p>
                  <p className="text-2xl font-bold text-primary">{optimizedBoards.length}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Total Waste</p>
                  <p className="text-2xl font-bold text-destructive">{totalWaste.toFixed(2)}"</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Avg Efficiency</p>
                  <p className="text-2xl font-bold text-accent">{avgEfficiency.toFixed(1)}%</p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="font-semibold text-foreground">Cut Plan</h3>
              {optimizedBoards.map((board) => (
                <Card key={board.boardNumber}>
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-base">Board #{board.boardNumber}</CardTitle>
                      <div className="flex gap-2">
                        <Badge variant="secondary">{board.cuts.length} cuts</Badge>
                        <Badge variant={board.efficiency > 90 ? "default" : "outline"}>
                          {board.efficiency.toFixed(1)}% efficient
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="space-y-1">
                      {board.cuts.map((cut, idx) => (
                        <div key={idx} className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">
                            Cut {idx + 1}: {cut.length}"
                          </span>
                          <span className="font-mono text-foreground">@ {cut.position.toFixed(2)}"</span>
                        </div>
                      ))}
                    </div>
                    <div className="flex items-center justify-between border-t border-border pt-2 text-sm">
                      <span className="text-muted-foreground">Waste:</span>
                      <span className="font-semibold text-destructive">{board.waste.toFixed(2)}"</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
