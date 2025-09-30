import { Card } from "@/components/ui/card"
import { Trophy, Zap, Target, Crown, Star, Award } from "lucide-react"

const badges = [
  { id: 1, name: "First Victory", icon: Trophy, color: "neon-cyan" },
  { id: 2, name: "Speed Demon", icon: Zap, color: "neon-purple" },
  { id: 3, name: "Sharpshooter", icon: Target, color: "neon-pink" },
  { id: 4, name: "Rising Star", icon: Star, color: "neon-orange" },
  { id: 5, name: "Tactician", icon: Award, color: "neon-cyan" },
  { id: 6, name: "Champion", icon: Crown, color: "neon-purple", locked: true },
]

export function BadgeCollection() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-foreground">Badge Collection</h2>
        <span className="text-sm text-muted-foreground">5 / 6 unlocked</span>
      </div>
      <Card className="bg-card/50 border-border/50 backdrop-blur-sm p-6">
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-4">
          {badges.map((badge) => {
            const Icon = badge.icon
            return (
              <div key={badge.id} className="text-center">
                <div
                  className={`w-16 h-16 mx-auto rounded-lg flex items-center justify-center mb-2 ${
                    badge.locked
                      ? "bg-background/50 border border-border/50 opacity-50"
                      : `bg-gradient-to-br from-${badge.color}/20 to-${badge.color}/5 border border-${badge.color}/30`
                  }`}
                >
                  <Icon className={`w-8 h-8 ${badge.locked ? "text-muted-foreground" : `text-${badge.color}`}`} />
                </div>
                <p className="text-xs text-muted-foreground">{badge.name}</p>
              </div>
            )
          })}
        </div>
      </Card>
    </div>
  )
}
