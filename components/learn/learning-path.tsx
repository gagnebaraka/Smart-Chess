import { Card } from "@/components/ui/card"
import { CheckCircle2, Circle, Lock } from "lucide-react"

const pathSteps = [
  { id: 1, title: "Basic Rules", completed: true, locked: false },
  { id: 2, title: "Piece Movement", completed: true, locked: false },
  { id: 3, title: "Opening Principles", completed: true, locked: false },
  { id: 4, title: "Tactical Patterns", completed: false, locked: false, current: true },
  { id: 5, title: "Positional Play", completed: false, locked: false },
  { id: 6, title: "Endgame Basics", completed: false, locked: true },
]

export function LearningPath() {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-foreground">Your Learning Path</h2>
      <Card className="bg-card/50 border-border/50 backdrop-blur-sm p-6">
        <div className="space-y-4">
          {pathSteps.map((step, index) => (
            <div key={step.id} className="flex items-center gap-4">
              {/* Icon */}
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                  step.completed
                    ? "bg-neon-cyan/20 border-2 border-neon-cyan"
                    : step.current
                      ? "bg-neon-purple/20 border-2 border-neon-purple"
                      : step.locked
                        ? "bg-background/50 border-2 border-border/50"
                        : "bg-background/50 border-2 border-border"
                }`}
              >
                {step.completed ? (
                  <CheckCircle2 className="w-5 h-5 text-neon-cyan" />
                ) : step.locked ? (
                  <Lock className="w-5 h-5 text-muted-foreground" />
                ) : (
                  <Circle className={`w-5 h-5 ${step.current ? "text-neon-purple" : "text-muted-foreground"}`} />
                )}
              </div>

              {/* Content */}
              <div className="flex-1">
                <p className={`font-medium ${step.current ? "text-neon-purple" : "text-foreground"}`}>{step.title}</p>
                {step.current && <p className="text-sm text-muted-foreground">In Progress</p>}
              </div>

              {/* Connector */}
              {index < pathSteps.length - 1 && (
                <div className="absolute left-[29px] w-0.5 h-8 bg-border/50" style={{ marginTop: "40px" }} />
              )}
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
