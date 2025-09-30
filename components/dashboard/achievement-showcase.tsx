import { Card } from "@/components/ui/card"
import { Trophy, Zap, Target, Crown } from "lucide-react"

const achievements = [
  {
    id: 1,
    name: "First Victory",
    description: "Won your first game",
    icon: Trophy,
    color: "neon-cyan",
    unlocked: true,
  },
  {
    id: 2,
    name: "Speed Demon",
    description: "Won 10 blitz games",
    icon: Zap,
    color: "neon-purple",
    unlocked: true,
  },
  {
    id: 3,
    name: "Sharpshooter",
    description: "Solved 50 puzzles",
    icon: Target,
    color: "neon-pink",
    unlocked: true,
  },
  {
    id: 4,
    name: "Champion",
    description: "Win a tournament",
    icon: Crown,
    color: "neon-orange",
    unlocked: false,
  },
]

export function AchievementShowcase() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-foreground">Achievements</h2>
        <a href="#" className="text-sm text-neon-cyan hover:underline">
          View All
        </a>
      </div>
      <Card className="bg-card/50 border-border/50 backdrop-blur-sm p-6">
        <div className="grid grid-cols-2 gap-3">
          {achievements.map((achievement) => {
            const Icon = achievement.icon
            return (
              <div
                key={achievement.id}
                className={`p-4 rounded-lg border ${
                  achievement.unlocked
                    ? `bg-gradient-to-br from-${achievement.color}/20 to-${achievement.color}/5 border-${achievement.color}/30`
                    : "bg-background/50 border-border/50 opacity-50"
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center mb-3 ${
                    achievement.unlocked
                      ? `bg-gradient-to-br from-${achievement.color}/20 to-${achievement.color}/5 border border-${achievement.color}/30`
                      : "bg-muted border border-border"
                  }`}
                >
                  <Icon
                    className={`w-5 h-5 ${achievement.unlocked ? `text-${achievement.color}` : "text-muted-foreground"}`}
                  />
                </div>
                <p className="text-sm font-medium text-foreground mb-1">{achievement.name}</p>
                <p className="text-xs text-muted-foreground">{achievement.description}</p>
              </div>
            )
          })}
        </div>
      </Card>
    </div>
  )
}
