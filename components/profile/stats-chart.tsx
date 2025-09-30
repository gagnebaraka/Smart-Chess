"use client"

import { Card } from "@/components/ui/card"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

const data = [
  { date: "Jan 1", rating: 1200 },
  { date: "Jan 8", rating: 1250 },
  { date: "Jan 15", rating: 1280 },
  { date: "Jan 22", rating: 1320 },
  { date: "Jan 29", rating: 1380 },
  { date: "Feb 5", rating: 1420 },
  { date: "Feb 12", rating: 1450 },
]

export function StatsChart() {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-foreground">Rating Progress</h2>
      <Card className="bg-card/50 border-border/50 backdrop-blur-sm p-6">
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(112, 224, 255, 0.1)" />
            <XAxis dataKey="date" stroke="rgba(255, 255, 255, 0.5)" style={{ fontSize: "12px" }} />
            <YAxis stroke="rgba(255, 255, 255, 0.5)" style={{ fontSize: "12px" }} />
            <Tooltip
              contentStyle={{
                backgroundColor: "rgba(0, 0, 0, 0.8)",
                border: "1px solid rgba(112, 224, 255, 0.3)",
                borderRadius: "8px",
              }}
            />
            <Line type="monotone" dataKey="rating" stroke="#70e0ff" strokeWidth={2} dot={{ fill: "#70e0ff", r: 4 }} />
          </LineChart>
        </ResponsiveContainer>
      </Card>
    </div>
  )
}
