import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { AlertTriangle, Eye, Ban } from "lucide-react"

const reports = [
  {
    id: 1,
    user: "SuspiciousPlayer123",
    reason: "Unusual move accuracy (98%)",
    severity: "high",
    game: "#45821",
    time: "10 min ago",
  },
  {
    id: 2,
    user: "FastMover99",
    reason: "Consistent instant moves",
    severity: "medium",
    game: "#45789",
    time: "1 hour ago",
  },
  {
    id: 3,
    user: "TabSwitcher",
    reason: "Multiple tab switches detected",
    severity: "low",
    game: "#45756",
    time: "2 hours ago",
  },
]

export function CheatReports() {
  return (
    <Card className="bg-card/50 border-border/50 backdrop-blur-sm p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-foreground">Cheat Reports</h3>
        <Badge variant="destructive" className="bg-destructive/20 text-destructive border-destructive/30">
          {reports.length} Active
        </Badge>
      </div>

      <div className="space-y-3">
        {reports.map((report) => (
          <div
            key={report.id}
            className={`p-4 rounded-lg border ${
              report.severity === "high"
                ? "bg-destructive/10 border-destructive/30"
                : report.severity === "medium"
                  ? "bg-neon-orange/10 border-neon-orange/30"
                  : "bg-neon-purple/10 border-neon-purple/30"
            }`}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-start gap-2">
                <AlertTriangle
                  className={`w-4 h-4 mt-0.5 ${
                    report.severity === "high"
                      ? "text-destructive"
                      : report.severity === "medium"
                        ? "text-neon-orange"
                        : "text-neon-purple"
                  }`}
                />
                <div>
                  <p className="text-sm font-medium text-foreground">{report.user}</p>
                  <p className="text-xs text-muted-foreground">{report.reason}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Game {report.game} • {report.time}
                  </p>
                </div>
              </div>
              <Badge variant={report.severity === "high" ? "destructive" : "secondary"} className="text-xs">
                {report.severity}
              </Badge>
            </div>

            <div className="flex gap-2">
              <Button size="sm" variant="outline" className="flex-1 border-border/50 bg-transparent">
                <Eye className="w-3 h-3 mr-1" />
                Review
              </Button>
              <Button size="sm" variant="destructive" className="flex-1">
                <Ban className="w-3 h-3 mr-1" />
                Ban
              </Button>
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}
