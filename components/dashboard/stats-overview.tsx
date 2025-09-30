import { Card } from "@/components/ui/card"
import { Trophy, Target, Flame, TrendingUp } from "lucide-react"

const stats = [
  {
    label: "Rating",
    value: "1450",
    change: "+25",
    icon: Trophy,
    color: "neon-cyan",
  },
  {
    label: "Win Rate",
    value: "62%",
    change: "+5%",
    icon: Target,
    color: "neon-purple",
  },
  {
    label: "Win Streak",
    value: "5",
    change: "Current",
    icon: Flame,
    color: "neon-pink",
  },
  {
    label: "Games Played",
    value: "127",
    change: "+12 this week",
    icon: TrendingUp,
    color: "neon-orange",
  },
]

export function StatsOverview() {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-foreground">Your Stats</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <Card
              key={stat.label}
              className={`bg-gradient-to-br from-${stat.color}/20 to-${stat.color}/5 border-${stat.color}/30 backdrop-blur-sm p-6`}
            >
              <div className="flex items-start justify-between mb-4">
                <div
                  className={`w-12 h-12 rounded-lg bg-gradient-to-br from-${stat.color}/20 to-${stat.color}/5 border border-${stat.color}/30 flex items-center justify-center`}
                >
                  <Icon className={`w-6 h-6 text-${stat.color}`} />
                </div>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <p className={`text-3xl font-bold text-${stat.color}`}>{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.change}</p>
              </div>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
