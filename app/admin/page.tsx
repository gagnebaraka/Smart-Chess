import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { AdminStats } from "@/components/admin/admin-stats"
import { CheatReports } from "@/components/admin/cheat-reports"
import { UserManagement } from "@/components/admin/user-management"
import { TournamentManagement } from "@/components/admin/tournament-management"

export default function AdminPage() {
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
            <h1 className="text-4xl font-bold text-foreground mb-2">Admin Dashboard</h1>
            <p className="text-muted-foreground">Monitor platform activity and manage users</p>
          </div>

          <AdminStats />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <CheatReports />
            <UserManagement />
          </div>

          <TournamentManagement />
        </div>
      </main>
    </div>
  )
}
