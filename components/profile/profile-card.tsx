import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Edit, Share2 } from "lucide-react"

export function ProfileCard() {
  return (
    <Card className="bg-card/50 border-border/50 backdrop-blur-sm p-6">
      <div className="text-center space-y-4">
        {/* Avatar */}
        <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-neon-cyan/20 to-neon-purple/20 border-2 border-neon-cyan/30 flex items-center justify-center text-5xl">
          ♔
        </div>

        {/* User Info */}
        <div>
          <h2 className="text-2xl font-bold text-foreground">ChessPlayer123</h2>
          <p className="text-sm text-muted-foreground">Member since Jan 2025</p>
        </div>

        {/* Level Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-neon-purple/20 to-neon-pink/20 border border-neon-purple/30">
          <span className="text-sm font-bold text-neon-purple">Level 3</span>
          <span className="text-sm text-muted-foreground">•</span>
          <span className="text-sm text-neon-cyan">Strategist</span>
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <Button variant="outline" className="flex-1 border-border/50 bg-transparent">
            <Edit className="w-4 h-4 mr-2" />
            Edit Profile
          </Button>
          <Button variant="outline" size="icon" className="border-border/50 bg-transparent">
            <Share2 className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </Card>
  )
}
