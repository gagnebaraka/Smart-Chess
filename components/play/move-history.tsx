import { Card } from "@/components/ui/card"

const moves = [
  { white: "e4", black: "e5" },
  { white: "Nf3", black: "Nc6" },
  { white: "Bc4", black: "Bc5" },
  { white: "c3", black: "Nf6" },
  { white: "d4", black: "exd4" },
]

export function MoveHistory() {
  return (
    <Card className="bg-card/50 border-border/50 backdrop-blur-sm p-6">
      <h3 className="text-lg font-bold text-foreground mb-4">Move History</h3>
      <div className="space-y-2 max-h-96 overflow-y-auto">
        {moves.map((move, index) => (
          <div key={index} className="flex items-center gap-3 text-sm">
            <span className="text-muted-foreground w-6">{index + 1}.</span>
            <span className="flex-1 text-foreground font-mono">{move.white}</span>
            <span className="flex-1 text-foreground font-mono">{move.black}</span>
          </div>
        ))}
      </div>
    </Card>
  )
}
