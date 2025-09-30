import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { RewardsBalance } from "@/components/rewards/rewards-balance"
import { RewardsShop } from "@/components/rewards/rewards-shop"
import { DailyMissions } from "@/components/rewards/daily-missions"
import { RewardHistory } from "@/components/rewards/reward-history"

export default function RewardsPage() {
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
            <h1 className="text-4xl font-bold text-foreground mb-2">Rewards</h1>
            <p className="text-muted-foreground">Earn coins, unlock cosmetics, and claim real rewards</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column */}
            <div className="lg:col-span-2 space-y-6">
              <RewardsBalance />
              <RewardsShop />
            </div>

            {/* Right Column */}
            <div className="space-y-6">
              <DailyMissions />
              <RewardHistory />
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
