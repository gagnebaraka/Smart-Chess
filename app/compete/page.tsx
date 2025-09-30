import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { TournamentGrid } from "@/components/compete/tournament-grid"
import { Leaderboards } from "@/components/compete/leaderboards"
import { ActiveChallenges } from "@/components/compete/active-challenges"

export default function CompetePage() {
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
            <h1 className="text-4xl font-bold text-foreground mb-2">Compete</h1>
            <p className="text-muted-foreground">Join tournaments and climb the leaderboards</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column */}
            <div className="lg:col-span-2 space-y-6">
              <TournamentGrid />
              <ActiveChallenges />
            </div>

            {/* Right Column */}
            <div>
              <Leaderboards />
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
