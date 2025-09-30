"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Lightbulb } from "lucide-react"
import { useState } from "react"

export function AIHints() {
  const [hintsUsed, setHintsUsed] = useState(0)
  const maxHints = 3

  const hints = [
    "Look at the back rank - the king has no escape squares",
    "Your rook can deliver a powerful check",
    "After the check, the opponent's only move leads to checkmate",
  ]

  return (
    <Card className="bg-card/50 border-border/50 backdrop-blur-sm p-6">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-foreground">AI Hints</h3>
          <span className="text-sm text-muted-foreground">
            {hintsUsed} / {maxHints}
          </span>
        </div>

        {hintsUsed > 0 ? (
          <div className="space-y-3">
            {hints.slice(0, hintsUsed).map((hint, index) => (
              <div key={index} className="p-3 rounded-lg bg-neon-cyan/10 border border-neon-cyan/30">
                <div className="flex items-start gap-2">
                  <Lightbulb className="w-4 h-4 text-neon-cyan mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-foreground">{hint}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">Need help? Get a hint from the AI tutor</p>
        )}

        <Button
          variant="outline"
          className="w-full border-neon-cyan/30 hover:bg-neon-cyan/10 bg-transparent"
          disabled={hintsUsed >= maxHints}
          onClick={() => setHintsUsed(hintsUsed + 1)}
        >
          <Lightbulb className="w-4 h-4 mr-2" />
          {hintsUsed >= maxHints ? "No More Hints" : "Get Hint"}
        </Button>
      </div>
    </Card>
  )
}
