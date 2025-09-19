"use client"

import { useState, useEffect } from "react"

export function WalletArchitecture() {
  const [balance, setBalance] = useState(194.32)
  const [available, setAvailable] = useState(174.32)
  const [pending, setPending] = useState(100.0)
  const [reserve, setReserve] = useState(20.0)

  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate balance changes
      setBalance((prev) => prev + (Math.random() - 0.5) * 2)
      setAvailable((prev) => prev + (Math.random() - 0.5) * 1.5)
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  return (
    <section className="py-24 px-6 bg-card/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-mono font-bold text-white mb-8">WALLET-NATIVE ARCHITECTURE</h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Every customer has a high-performance wallet with support for balances, credits, overdrafts, and reserves.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">Billing becomes instant and programmable.</p>
          </div>

          <div className="border border-border/50 rounded-lg bg-card/20 backdrop-blur-sm p-6">
            <div className="flex gap-2 mb-6">
              <div className="px-3 py-1 bg-muted/20 rounded text-xs font-mono">USD</div>
              <div className="px-3 py-1 bg-primary/20 rounded text-xs font-mono text-primary">CREDIT</div>
              <div className="px-3 py-1 bg-muted/20 rounded text-xs font-mono">VOUCHER</div>
            </div>

            <div className="text-right mb-8">
              <div className="text-3xl font-mono font-bold text-white">${balance.toFixed(2)}</div>
              <div className="text-sm text-muted-foreground">Total USD Balance</div>
            </div>

            <div className="space-y-4 mb-8">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-primary rounded-full"></div>
                  <span className="text-sm font-mono">Available</span>
                </div>
                <span className="font-mono text-primary">${available.toFixed(2)}</span>
              </div>

              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <span className="text-sm font-mono">Pending</span>
                </div>
                <span className="font-mono text-yellow-500">${pending.toFixed(2)}</span>
              </div>

              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-muted-foreground rounded-full"></div>
                  <span className="text-sm font-mono">Reserve</span>
                </div>
                <span className="font-mono text-muted-foreground">${reserve.toFixed(2)}</span>
              </div>
            </div>

            <div className="border-t border-border/50 pt-4 mb-6">
              <div className="text-sm font-mono text-muted-foreground mb-2">RUNWAY ESTIMATE</div>
              <div className="text-2xl font-mono font-bold text-white">14 DAYS</div>
              <div className="text-xs text-muted-foreground">Based on avg. daily usage of $12.45</div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button className="bg-white text-black font-mono text-sm py-2 px-4 rounded hover:bg-gray-100 transition-colors">
                TOP UP
              </button>
              <button className="border border-border/50 text-white font-mono text-sm py-2 px-4 rounded hover:bg-card/20 transition-colors">
                ENABLE AUTO RECHARGE
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
