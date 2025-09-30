import { Card } from "@/components/ui/card"
import { AlertCircle } from "lucide-react"

const weaknesses = [
  { area: "Middlegame Tactics", severity: 75, color: "destructive" },
  { area: "Pawn Structure", severity: 60, color: "neon-orange" },
  { area: "Time Management", severity: 45, color: "neon-purple" },
]

export function WeaknessAnalysis() {
  return (
    <Card className="bg-card/50 border-border/50 backdrop-blur-sm p-6">
      <h3 className="text-lg font-bold text-foreground mb-4">Areas to Improve</h3>
      <div className="space-y-4">
        {weaknesses.map((weakness) => (
          <div key={weakness.area} className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <AlertCircle className={`w-4 h-4 text-${weakness.color}`} />
                <span className="text-sm font-medium text-foreground">{weakness.area}</span>
              </div>
              <span className="text-xs text-muted-foreground">{weakness.severity}%</span>
            </div>
            <div className="h-2 bg-background/50 rounded-full overflow-hidden">
              <div className={`h-full bg-${weakness.color}`} style={{ width: `${weakness.severity}%` }} />
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}
