"use client"

import { Card } from "@/components/ui/card"
import { useState } from "react"

const initialBoard = [
  ["♜", "♞", "♝", "♛", "♚", "♝", "♞", "♜"],
  ["♟", "♟", "♟", "♟", "♟", "♟", "♟", "♟"],
  ["", "", "", "", "", "", "", ""],
  ["", "", "", "", "", "", "", ""],
  ["", "", "", "", "", "", "", ""],
  ["", "", "", "", "", "", "", ""],
  ["♙", "♙", "♙", "♙", "♙", "♙", "♙", "♙"],
  ["♖", "♘", "♗", "♕", "♔", "♗", "♘", "♖"],
]

export function ChessBoard() {
  const [board, setBoard] = useState(initialBoard)
  const [selectedSquare, setSelectedSquare] = useState<[number, number] | null>(null)

  const handleSquareClick = (row: number, col: number) => {
    if (selectedSquare) {
      // Move piece
      const newBoard = board.map((r) => [...r])
      const [fromRow, fromCol] = selectedSquare
      newBoard[row][col] = newBoard[fromRow][fromCol]
      newBoard[fromRow][fromCol] = ""
      setBoard(newBoard)
      setSelectedSquare(null)
    } else if (board[row][col]) {
      // Select piece
      setSelectedSquare([row, col])
    }
  }

  return (
    <Card className="bg-card/50 border-border/50 backdrop-blur-sm p-6">
      <div className="aspect-square max-w-2xl mx-auto">
        <div className="grid grid-cols-8 gap-0 border-2 border-neon-cyan/30 rounded-lg overflow-hidden">
          {board.map((row, rowIndex) =>
            row.map((piece, colIndex) => {
              const isLight = (rowIndex + colIndex) % 2 === 0
              const isSelected = selectedSquare?.[0] === rowIndex && selectedSquare?.[1] === colIndex

              return (
                <button
                  key={`${rowIndex}-${colIndex}`}
                  onClick={() => handleSquareClick(rowIndex, colIndex)}
                  className={`aspect-square flex items-center justify-center text-4xl transition-all ${
                    isSelected
                      ? "bg-neon-cyan/30 ring-2 ring-neon-cyan"
                      : isLight
                        ? "bg-background/80 hover:bg-background"
                        : "bg-secondary/50 hover:bg-secondary/70"
                  }`}
                >
                  {piece}
                </button>
              )
            }),
          )}
        </div>
      </div>
    </Card>
  )
}
