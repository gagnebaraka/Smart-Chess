import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Bot, Sparkles } from "lucide-react"

export function AITutorCard() {
  return (
    <Card className="bg-gradient-to-br from-neon-cyan/20 to-neon-purple/20 border-neon-cyan/30 backdrop-blur-sm p-6">
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-neon-cyan/20 to-neon-purple/20 border border-neon-cyan/30 flex items-center justify-center">
            <Bot className="w-6 h-6 text-neon-cyan" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-foreground">AI Tutor</h3>
            <p className="text-sm text-muted-foreground">Your personal coach</p>
          </div>
        </div>

        <div className="space-y-2 text-sm">
          <p className="text-foreground">{"Your AI tutor has analyzed your recent games and recommends working on:"}</p>
          <ul className="space-y-1 text-muted-foreground">
            <li className="flex items-center gap-2">
              <Sparkles className="w-3 h-3 text-neon-cyan" />
              <span>Tactical awareness in the middlegame</span>
            </li>
            <li className="flex items-center gap-2">
              <Sparkles className="w-3 h-3 text-neon-purple" />
              <span>Pawn structure understanding</span>
            </li>
          </ul>
        </div>

        <Button className="w-full bg-gradient-to-r from-neon-cyan to-neon-purple hover:opacity-90 text-white border-0">
          Start Personalized Lesson
        </Button>
      </div>
    </Card>
  )
}
