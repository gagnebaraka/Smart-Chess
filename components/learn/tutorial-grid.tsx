import { Card } from "@/components/ui/card"
import { BookOpen, Target, Crown, Zap } from "lucide-react"

const tutorials = [
  {
    id: 1,
    title: "Opening Principles",
    description: "Learn the fundamentals of chess openings",
    icon: BookOpen,
    color: "neon-cyan",
    progress: 75,
    lessons: 8,
    completed: 6,
  },
  {
    id: 2,
    title: "Tactical Patterns",
    description: "Master forks, pins, and skewers",
    icon: Target,
    color: "neon-purple",
    progress: 50,
    lessons: 12,
    completed: 6,
  },
  {
    id: 3,
    title: "Endgame Mastery",
    description: "Win with fewer pieces on the board",
    icon: Crown,
    color: "neon-pink",
    progress: 25,
    lessons: 10,
    completed: 2,
  },
  {
    id: 4,
    title: "Speed Chess",
    description: "Improve your blitz and bullet skills",
    icon: Zap,
    color: "neon-orange",
    progress: 0,
    lessons: 6,
    completed: 0,
    locked: true,
  },
]

export function TutorialGrid() {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-foreground">Tutorials</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {tutorials.map((tutorial) => {
          const Icon = tutorial.icon
          return (
            <Card
              key={tutorial.id}
              className={`bg-gradient-to-br from-${tutorial.color}/20 to-${tutorial.color}/5 border-${tutorial.color}/30 backdrop-blur-sm p-6 ${
                tutorial.locked ? "opacity-50" : "hover:scale-105 transition-all cursor-pointer"
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br from-${tutorial.color}/20 to-${tutorial.color}/5 border border-${tutorial.color}/30 flex items-center justify-center`}
                  >
                    <Icon className={`w-6 h-6 text-${tutorial.color}`} />
                  </div>
                  {tutorial.locked && (
                    <span className="px-2 py-1 rounded-lg bg-background/50 border border-border/50 text-xs text-muted-foreground">
                      Locked
                    </span>
                  )}
                </div>

                <div>
                  <h3 className={`text-lg font-bold text-${tutorial.color} mb-1`}>{tutorial.title}</h3>
                  <p className="text-sm text-muted-foreground mb-3">{tutorial.description}</p>

                  {!tutorial.locked && (
                    <>
                      <div className="flex items-center justify-between text-xs text-muted-foreground mb-2">
                        <span>
                          {tutorial.completed} / {tutorial.lessons} lessons
                        </span>
                        <span>{tutorial.progress}%</span>
                      </div>
                      <div className="h-2 bg-background/50 rounded-full overflow-hidden">
                        <div
                          className={`h-full bg-gradient-to-r from-${tutorial.color} to-${tutorial.color}/50`}
                          style={{ width: `${tutorial.progress}%` }}
                        />
                      </div>
                    </>
                  )}
                </div>
              </div>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
