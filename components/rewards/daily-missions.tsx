import { Card } from "@/components/ui/card"
import { CheckCircle2, Circle } from "lucide-react"

const missions = [
  { id: 1, title: "Play 3 games", progress: 3, goal: 3, reward: 100, completed: true },
  { id: 2, title: "Win 2 games", progress: 1, goal: 2, reward: 150, completed: false },
  { id: 3, title: "Solve daily puzzle", progress: 0, goal: 1, reward: 50, completed: false },
  { id: 4, title: "Complete a lesson", progress: 0, goal: 1, reward: 75, completed: false },
]

export function DailyMissions() {
  return (
    <Card className="bg-card/50 border-border/50 backdrop-blur-sm p-6">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-foreground">Daily Missions</h3>
          <span className="text-xs text-muted-foreground">Resets in 8h</span>
        </div>

        <div className="space-y-3">
          {missions.map((mission) => (
            <div
              key={mission.id}
              className={`p-3 rounded-lg border ${
                mission.completed ? "bg-neon-cyan/10 border-neon-cyan/30" : "bg-background/50 border-border/50"
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="mt-0.5">
                  {mission.completed ? (
                    <CheckCircle2 className="w-5 h-5 text-neon-cyan" />
                  ) : (
                    <Circle className="w-5 h-5 text-muted-foreground" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`text-sm font-medium ${mission.completed ? "text-neon-cyan" : "text-foreground"}`}>
                    {mission.title}
                  </p>
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-xs text-muted-foreground">
                      {mission.progress}/{mission.goal}
                    </span>
                    <span className="text-xs text-neon-cyan font-medium">+{mission.reward}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Card>
  )
}
