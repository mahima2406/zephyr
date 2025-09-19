"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface ActivityItem {
  id: string
  time: string
  type: "usage" | "fee" | "token" | "debit"
  description: string
  amount?: string
  icon: string
}

export function AnimatedActivityStream() {
  const [activities, setActivities] = useState<ActivityItem[]>([
    {
      id: "1",
      time: "11:40:36 PM",
      type: "usage",
      description: '"code_generation" usage received',
      icon: "🔧",
    },
    {
      id: "2",
      time: "11:40:36 PM",
      type: "fee",
      description: "Generated fees for usage",
      icon: "💰",
    },
    {
      id: "3",
      time: "11:40:36 PM",
      type: "token",
      description: "Input tokens (230): $0.01",
      icon: "📥",
    },
    {
      id: "4",
      time: "11:40:37 PM",
      type: "token",
      description: "Output tokens (1120): $0.13",
      icon: "📤",
    },
    {
      id: "5",
      time: "11:40:37 PM",
      type: "debit",
      description: "Balance Debited: $0.14",
      icon: "💳",
    },
  ])

  const [currentBalance, setCurrentBalance] = useState(5.17)
  const [autoRechargeThreshold] = useState(5.0)
  const [autoRechargeAmount] = useState(10.0)

  useEffect(() => {
    const interval = setInterval(() => {
      const newActivity: ActivityItem = {
        id: Date.now().toString(),
        time: new Date().toLocaleTimeString(),
        type: ["usage", "fee", "token", "debit"][Math.floor(Math.random() * 4)] as any,
        description: [
          '"image_generation" usage received',
          "Generated fees for usage",
          `Input tokens (${Math.floor(Math.random() * 500 + 100)}): $${(Math.random() * 0.05).toFixed(2)}`,
          `Balance Debited: $${(Math.random() * 0.5 + 0.1).toFixed(2)}`,
        ][Math.floor(Math.random() * 4)],
        icon: ["🎨", "💰", "📥", "💳"][Math.floor(Math.random() * 4)],
      }

      setActivities((prev) => [newActivity, ...prev.slice(0, 4)])

      // Simulate balance changes
      if (newActivity.type === "debit") {
        setCurrentBalance((prev) => {
          const newBalance = prev - (Math.random() * 0.5 + 0.1)
          return Math.max(newBalance, 0)
        })
      }
    }, 4000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Activity Stream */}
      <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-mono text-sm text-foreground">ACTIVITY STREAM</h3>
          <Badge className="bg-primary/20 text-primary border-primary/30 font-mono text-xs">● LIVE</Badge>
        </div>

        <div className="space-y-3 max-h-64 overflow-y-auto">
          {activities.map((activity, index) => (
            <div
              key={activity.id}
              className={`flex items-start gap-3 p-3 rounded-lg transition-all duration-500 ${
                index === 0 ? "bg-primary/10 border border-primary/20" : "bg-muted/20"
              }`}
            >
              <span className="text-sm">{activity.icon}</span>
              <div className="flex-1 min-w-0">
                <div className="text-xs text-muted-foreground font-mono">{activity.time}</div>
                <div className="text-sm text-foreground font-mono truncate">{activity.description}</div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Wallet Status */}
      <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
        <h3 className="font-mono text-sm text-foreground mb-4">WALLET</h3>

        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground font-mono">Current Balance:</span>
            <span className="text-lg font-mono text-primary">${currentBalance.toFixed(2)}</span>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground font-mono">Auto-recharge threshold:</span>
            <span className="text-sm font-mono text-foreground">${autoRechargeThreshold.toFixed(2)}</span>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground font-mono">Auto-recharge amount:</span>
            <span className="text-sm font-mono text-primary">+${autoRechargeAmount.toFixed(2)}</span>
          </div>

          {/* Balance indicator */}
          <div className="pt-2">
            <div className="flex justify-between text-xs text-muted-foreground font-mono mb-1">
              <span>Balance Status</span>
              <span>{currentBalance <= autoRechargeThreshold ? "LOW" : "OK"}</span>
            </div>
            <div className="w-full bg-muted rounded-full h-2">
              <div
                className={`h-2 rounded-full transition-all duration-1000 ${
                  currentBalance <= autoRechargeThreshold ? "bg-destructive animate-pulse" : "bg-primary"
                }`}
                style={{ width: `${Math.max((currentBalance / 20) * 100, 10)}%` }}
              />
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}
