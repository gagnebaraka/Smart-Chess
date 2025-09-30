import { Card } from "@/components/ui/card"
import { Target, Trophy, Zap } from "lucide-react"

const challenges = [
  {
    id: 1,
    title: "Win Streak Master",
    description: "Win 5 games in a row",
    progress: 3,
    goal: 5,
    reward: 500,
    icon: Zap,
    color: "neon-cyan",
  },
  {
    id: 2,
    title: "Blitz Champion",
    description: "Win 10 blitz games this week",
    progress: 7,
    goal: 10,
    reward: 750,
    icon: Target,
    color: "neon-purple",
  },
  {
    id: 3,
    title: "Tournament Victor",
    description: "Win any tournament",
    progress: 0,
    goal: 1,
    reward: 2000,
    icon: Trophy,
    color: "neon-pink",
  },
]

export function ActiveChallenges() {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-foreground">Active Challenges</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {challenges.map((challenge) => {
          const Icon = challenge.icon
          const progressPercent = (challenge.progress / challenge.goal) * 100

          return (
            <Card
              key={challenge.id}
              className={`bg-gradient-to-br from-${challenge.color}/20 to-${challenge.color}/5 border-${challenge.color}/30 backdrop-blur-sm p-6`}
            >
              <div className="space-y-4">
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br from-${challenge.color}/20 to-${challenge.color}/5 border border-${challenge.color}/30 flex items-center justify-center`}
                >
                  <Icon className={`w-6 h-6 text-${challenge.color}`} />
                </div>

                <div>
                  <h3 className={`text-lg font-bold text-${challenge.color} mb-1`}>{challenge.title}</h3>
                  <p className="text-sm text-muted-foreground mb-3">{challenge.description}</p>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>
                        {challenge.progress} / {challenge.goal}
                      </span>
                      <span>{Math.round(progressPercent)}%</span>
                    </div>
                    <div className="h-2 bg-background/50 rounded-full overflow-hidden">
                      <div
                        className={`h-full bg-gradient-to-r from-${challenge.color} to-${challenge.color}/50`}
                        style={{ width: `${progressPercent}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-border/50">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Reward</span>
                    <span className={`text-${challenge.color} font-medium`}>{challenge.reward} coins</span>
                  </div>
                </div>
              </div>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
