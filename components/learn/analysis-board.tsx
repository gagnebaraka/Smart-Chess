"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, SkipBack, SkipForward } from "lucide-react"

const analysisBoard = [
  ["♜", "♞", "♝", "♛", "♚", "♝", "♞", "♜"],
  ["♟", "♟", "♟", "", "♟", "♟", "♟", "♟"],
  ["", "", "", "♟", "", "", "", ""],
  ["", "", "", "", "", "", "", ""],
  ["", "", "", "", "♙", "", "", ""],
  ["", "", "", "", "", "", "", ""],
  ["♙", "♙", "♙", "♙", "", "♙", "♙", "♙"],
  ["♖", "♘", "♗", "♕", "♔", "♗", "♘", "♖"],
]

export function AnalysisBoard() {
  return (
    <Card className="bg-card/50 border-border/50 backdrop-blur-sm p-6">
      <div className="space-y-6">
        {/* Board */}
        <div className="aspect-square max-w-2xl mx-auto">
          <div className="grid grid-cols-8 gap-0 border-2 border-neon-cyan/30 rounded-lg overflow-hidden">
            {analysisBoard.map((row, rowIndex) =>
              row.map((piece, colIndex) => {
                const isLight = (rowIndex + colIndex) % 2 === 0
                return (
                  <div
                    key={`${rowIndex}-${colIndex}`}
                    className={`aspect-square flex items-center justify-center text-4xl ${
                      isLight ? "bg-background/80" : "bg-secondary/50"
                    }`}
                  >
                    {piece}
                  </div>
                )
              }),
            )}
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-2">
          <Button variant="outline" size="icon" className="border-border/50 bg-transparent">
            <SkipBack className="w-4 h-4" />
          </Button>
          <Button variant="outline" size="icon" className="border-border/50 bg-transparent">
            <ChevronLeft className="w-4 h-4" />
          </Button>
          <div className="px-4 py-2 rounded-lg bg-background/50 border border-border/50">
            <span className="text-sm font-medium text-foreground">Move 12</span>
          </div>
          <Button variant="outline" size="icon" className="border-border/50 bg-transparent">
            <ChevronRight className="w-4 h-4" />
          </Button>
          <Button variant="outline" size="icon" className="border-border/50 bg-transparent">
            <SkipForward className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </Card>
  )
}
