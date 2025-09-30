import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { StatsOverview } from "@/components/dashboard/stats-overview"
import { RecentMatches } from "@/components/dashboard/recent-matches"
import { AchievementShowcase } from "@/components/dashboard/achievement-showcase"
import { QuickActions } from "@/components/dashboard/quick-actions"

export default function DashboardPage() {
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
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Stats & Matches */}
          <div className="lg:col-span-2 space-y-6">
            <StatsOverview />
            <RecentMatches />
          </div>

          {/* Right Column - Quick Actions & Achievements */}
          <div className="space-y-6">
            <QuickActions />
            <AchievementShowcase />
          </div>
        </div>
      </main>
    </div>
  )
}
