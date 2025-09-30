import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { ProfileCard } from "@/components/profile/profile-card"
import { StatsChart } from "@/components/profile/stats-chart"
import { MatchHistory } from "@/components/profile/match-history"
import { BadgeCollection } from "@/components/profile/badge-collection"
import { CustomizationPanel } from "@/components/profile/customization-panel"

export default function ProfilePage() {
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
          {/* Left Column - Profile & Customization */}
          <div className="space-y-6">
            <ProfileCard />
            <CustomizationPanel />
          </div>

          {/* Right Column - Stats & History */}
          <div className="lg:col-span-2 space-y-6">
            <StatsChart />
            <BadgeCollection />
            <MatchHistory />
          </div>
        </div>
      </main>
    </div>
  )
}
