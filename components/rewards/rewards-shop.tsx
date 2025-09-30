import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Palette, Crown, Sparkles, Zap } from "lucide-react"

const shopItems = [
  {
    id: 1,
    name: "Neon Theme",
    description: "Futuristic neon board theme",
    price: 1000,
    type: "theme",
    icon: Palette,
    color: "neon-cyan",
  },
  {
    id: 2,
    name: "Crown Avatar",
    description: "Exclusive crown piece avatar",
    price: 2500,
    type: "avatar",
    icon: Crown,
    color: "neon-purple",
  },
  {
    id: 3,
    name: "Victory Animation",
    description: "Special win celebration effect",
    price: 1500,
    type: "effect",
    icon: Sparkles,
    color: "neon-pink",
  },
  {
    id: 4,
    name: "XP Boost",
    description: "2x XP for 24 hours",
    price: 500,
    type: "boost",
    icon: Zap,
    color: "neon-orange",
  },
]

export function RewardsShop() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-foreground">Shop</h2>
        <div className="flex gap-2">
          <button className="px-3 py-1 rounded-lg bg-neon-cyan/20 border border-neon-cyan/30 text-sm text-neon-cyan">
            All
          </button>
          <button className="px-3 py-1 rounded-lg bg-background/50 border border-border/50 text-sm text-muted-foreground hover:bg-background">
            Themes
          </button>
          <button className="px-3 py-1 rounded-lg bg-background/50 border border-border/50 text-sm text-muted-foreground hover:bg-background">
            Avatars
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {shopItems.map((item) => {
          const Icon = item.icon
          return (
            <Card
              key={item.id}
              className={`bg-gradient-to-br from-${item.color}/20 to-${item.color}/5 border-${item.color}/30 backdrop-blur-sm p-6`}
            >
              <div className="flex items-start gap-4">
                <div
                  className={`w-16 h-16 rounded-xl bg-gradient-to-br from-${item.color}/20 to-${item.color}/5 border border-${item.color}/30 flex items-center justify-center flex-shrink-0`}
                >
                  <Icon className={`w-8 h-8 text-${item.color}`} />
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className={`text-lg font-bold text-${item.color} mb-1`}>{item.name}</h3>
                  <p className="text-sm text-muted-foreground mb-3">{item.description}</p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Sparkles className={`w-4 h-4 text-${item.color}`} />
                      <span className={`text-lg font-bold text-${item.color}`}>{item.price}</span>
                    </div>
                    <Button
                      size="sm"
                      className={`bg-gradient-to-r from-${item.color} to-${item.color}/70 hover:opacity-90 text-white border-0`}
                    >
                      Buy
                    </Button>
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
