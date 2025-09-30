"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import { CheckCircle2, XCircle, RotateCcw } from "lucide-react"

const puzzleBoard = [
  ["", "", "", "", "♚", "", "", "♜"],
  ["", "", "", "", "", "", "", ""],
  ["", "", "", "", "", "", "", ""],
  ["", "", "", "", "", "", "", ""],
  ["", "", "", "", "", "", "", ""],
  ["", "", "", "", "", "", "", ""],
  ["", "", "", "", "", "", "♙", ""],
  ["", "", "", "", "♔", "", "", "♖"],
]

export function PuzzleBoard() {
  const [solved, setSolved] = useState<boolean | null>(null)

  return (
    <Card className="bg-card/50 border-border/50 backdrop-blur-sm p-6">
      <div className="space-y-6">
        {/* Board */}
        <div className="aspect-square max-w-2xl mx-auto">
          <div className="grid grid-cols-8 gap-0 border-2 border-neon-purple/30 rounded-lg overflow-hidden">
            {puzzleBoard.map((row, rowIndex) =>
              row.map((piece, colIndex) => {
                const isLight = (rowIndex + colIndex) % 2 === 0
                return (
                  <button
                    key={`${rowIndex}-${colIndex}`}
                    className={`aspect-square flex items-center justify-center text-4xl transition-all ${
                      isLight ? "bg-background/80 hover:bg-background" : "bg-secondary/50 hover:bg-secondary/70"
                    }`}
                  >
                    {piece}
                  </button>
                )
              }),
            )}
          </div>
        </div>

        {/* Result */}
        {solved !== null && (
          <div
            className={`p-4 rounded-lg border-2 ${
              solved ? "bg-neon-cyan/10 border-neon-cyan/30" : "bg-destructive/10 border-destructive/30"
            }`}
          >
            <div className="flex items-center gap-3">
              {solved ? (
                <>
                  <CheckCircle2 className="w-6 h-6 text-neon-cyan" />
                  <div>
                    <p className="font-medium text-neon-cyan">Puzzle Solved!</p>
                    <p className="text-sm text-muted-foreground">+50 XP earned</p>
                  </div>
                </>
              ) : (
                <>
                  <XCircle className="w-6 h-6 text-destructive" />
                  <div>
                    <p className="font-medium text-destructive">Not quite right</p>
                    <p className="text-sm text-muted-foreground">Try again or get a hint</p>
                  </div>
                </>
              )}
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-3">
          <Button variant="outline" className="flex-1 border-border/50 bg-transparent" onClick={() => setSolved(null)}>
            <RotateCcw className="w-4 h-4 mr-2" />
            Reset
          </Button>
          <Button
            className="flex-1 bg-gradient-to-r from-neon-purple to-neon-pink hover:opacity-90 text-white border-0"
            onClick={() => setSolved(true)}
          >
            Check Solution
          </Button>
        </div>
      </div>
    </Card>
  )
}
