import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { GameModeSelector } from "@/components/play/game-mode-selector"
import { ActiveGames } from "@/components/play/active-games"
import { SpectateGames } from "@/components/play/spectate-games"

export default function PlayPage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-secondary/20" />

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(112,224,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(112,224,255,0.05)_1px,transparent_1px)] bg-[size:50px_50px]" />

      {/* Header */}
      <DashboardHeader />

      {/* Main Content */}
      <main className="relative z-10 container mx-auto px-6 py-8">
        <div className="space-y-8">
          <div>
            <h1 className="text-4xl font-bold text-foreground mb-2">Play Chess</h1>
            <p className="text-muted-foreground">Choose your game mode and start playing</p>
          </div>

          <GameModeSelector />
          <ActiveGames />
          <SpectateGames />
        </div>
      </main>
    </div>
  )
}
