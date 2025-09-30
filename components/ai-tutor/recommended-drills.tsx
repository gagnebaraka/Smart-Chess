import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Target, Zap, Crown } from "lucide-react"

const drills = [
  { id: 1, title: "Fork Patterns", icon: Target, color: "neon-cyan" },
  { id: 2, title: "Pin Recognition", icon: Zap, color: "neon-purple" },
  { id: 3, title: "Endgame Practice", icon: Crown, color: "neon-pink" },
]

export function RecommendedDrills() {
  return (
    <Card className="bg-card/50 border-border/50 backdrop-blur-sm p-6">
      <h3 className="text-lg font-bold text-foreground mb-4">Recommended Drills</h3>
      <div className="space-y-3">
        {drills.map((drill) => {
          const Icon = drill.icon
          return (
            <Button
              key={drill.id}
              variant="outline"
              className={`w-full justify-start gap-3 border-${drill.color}/30 hover:bg-${drill.color}/10 bg-transparent`}
            >
              <Icon className={`w-5 h-5 text-${drill.color}`} />
              <span className="text-foreground">{drill.title}</span>
            </Button>
          )
        })}
      </div>
    </Card>
  )
}
