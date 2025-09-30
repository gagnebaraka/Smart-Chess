import { Card } from "@/components/ui/card"
import { AlertCircle } from "lucide-react"

const mistakes = [
  { move: 12, description: "Missed a tactical opportunity", severity: "minor" },
  { move: 18, description: "Allowed opponent to gain material", severity: "major" },
  { move: 24, description: "Weakened king safety", severity: "minor" },
]

export function MistakesList() {
  return (
    <Card className="bg-card/50 border-border/50 backdrop-blur-sm p-6">
      <h3 className="text-lg font-bold text-foreground mb-4">Mistakes</h3>
      <div className="space-y-3">
        {mistakes.map((mistake, index) => (
          <div
            key={index}
            className={`p-3 rounded-lg border ${
              mistake.severity === "major"
                ? "bg-destructive/10 border-destructive/30"
                : "bg-neon-orange/10 border-neon-orange/30"
            }`}
          >
            <div className="flex items-start gap-2">
              <AlertCircle
                className={`w-4 h-4 mt-0.5 flex-shrink-0 ${
                  mistake.severity === "major" ? "text-destructive" : "text-neon-orange"
                }`}
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground">Move {mistake.move}</p>
                <p className="text-xs text-muted-foreground">{mistake.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}
