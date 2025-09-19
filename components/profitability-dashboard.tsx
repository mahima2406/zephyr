"use client"

import { useState, useEffect } from "react"

interface BilledOutcome {
  event: string
  revenue: number
  cost: number
  margin: number
  status: "positive" | "negative" | "neutral"
}

export function ProfitabilityDashboard() {
  const [outcomes, setOutcomes] = useState<BilledOutcome[]>([
    { event: "Chat Conversation", revenue: 6.25, cost: 0, margin: 100, status: "positive" },
    { event: "Video Analysis", revenue: 7.5, cost: 2.1, margin: 72, status: "positive" },
    { event: "Audio Transcription", revenue: 6.2, cost: 0.088, margin: 98, status: "positive" },
    { event: "Image Generation", revenue: 1.0, cost: 0.52, margin: 48, status: "neutral" },
    { event: "Text Completion", revenue: 0.35, cost: 0.15, margin: 57, status: "positive" },
    { event: "Code Generation", revenue: 1.8, cost: 0.75, margin: 58, status: "positive" },
  ])

  useEffect(() => {
    const interval = setInterval(() => {
      setOutcomes((prev) =>
        prev.map((outcome) => ({
          ...outcome,
          revenue: outcome.revenue + (Math.random() - 0.5) * 0.1,
          cost: outcome.cost + (Math.random() - 0.5) * 0.05,
          margin: Math.max(0, Math.min(100, outcome.margin + (Math.random() - 0.5) * 5)),
        })),
      )
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  return (
    <section className="py-24 px-6 bg-card/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <h2 className="text-4xl md:text-5xl font-mono font-bold text-white mb-8">PROFITABILITY BUILT IN</h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Zephyr correlates both revenue and cost events against your workloads. See profitability in real time at
              the level of product outcomes, workloads, or customers.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Refine pricing directly inside Zephyr. Test new tiers, adjust credits, or shift to outcome-based billing
              without touching code. Spot where margins are slipping and where they are strongest.
            </p>
          </div>

          <div className="border border-border/50 rounded-lg bg-card/20 backdrop-blur-sm overflow-hidden">
            <div className="border-b border-border/50 p-4">
              <h3 className="font-mono font-semibold text-white">BILLED OUTCOMES</h3>
            </div>

            <div className="p-4">
              <div className="grid grid-cols-4 gap-4 text-xs font-mono text-muted-foreground mb-4 pb-2 border-b border-border/30">
                <div>EVENT</div>
                <div className="text-right">REV</div>
                <div className="text-right">COST</div>
                <div className="text-right">MARGIN</div>
              </div>

              <div className="space-y-3">
                {outcomes.map((outcome, index) => (
                  <div key={index} className="grid grid-cols-4 gap-4 items-center text-sm">
                    <div className="flex items-center gap-2">
                      <div
                        className={`w-2 h-2 rounded-full ${
                          outcome.status === "positive"
                            ? "bg-primary"
                            : outcome.status === "negative"
                              ? "bg-red-500"
                              : "bg-yellow-500"
                        }`}
                      ></div>
                      <span className="font-mono text-white">{outcome.event}</span>
                    </div>
                    <div className="text-right font-mono text-white">${outcome.revenue.toFixed(3)}</div>
                    <div className="text-right font-mono text-muted-foreground">${outcome.cost.toFixed(3)}</div>
                    <div
                      className={`text-right font-mono ${
                        outcome.margin > 70 ? "text-primary" : outcome.margin > 40 ? "text-yellow-500" : "text-red-500"
                      }`}
                    >
                      {outcome.margin.toFixed(0)}%
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
