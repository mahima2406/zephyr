"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Bot, CreditCard, Zap } from "lucide-react"

export function AnimatedWalletPreview() {
  const [balance, setBalance] = useState(16.9)
  const [isGenerating, setIsGenerating] = useState(false)
  const [rechargeAmount, setRechargeAmount] = useState(10)
  const [chargeAmount, setChargeAmount] = useState(0)
  const [showCharge, setShowCharge] = useState(false)
  const [isRecharging, setIsRecharging] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      const charge = Math.random() * 0.8 + 0.2 // Random charge between $0.20-$1.00

      setChargeAmount(charge)
      setShowCharge(true)
      setIsGenerating(true)

      // Show charge for 1.5 seconds
      setTimeout(() => {
        setShowCharge(false)
        setIsGenerating(false)
      }, 1500)

      // Deduct from balance after showing charge
      setTimeout(() => {
        setBalance((prev) => {
          const newBalance = prev - charge

          if (newBalance <= 10 && prev > 10) {
            setIsRecharging(true)
            setTimeout(() => {
              setBalance((current) => current + rechargeAmount)
              setRechargeAmount((prev) => prev + 5)
              setIsRecharging(false)
            }, 2000)
          }
          return Math.max(newBalance, 0)
        })
      }, 500)
    }, 4000)

    return () => clearInterval(interval)
  }, [rechargeAmount])

  return (
    <div className="relative">
      <div className="text-center mb-8">
        <div className="inline-block border border-dashed border-primary/30 px-4 py-2 rounded-lg mb-4">
          <span className="text-primary font-mono text-sm tracking-wider">WALLET PREVIEW</span>
        </div>
      </div>

      {showCharge && (
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none">
          <div className="bg-destructive/90 backdrop-blur-sm text-destructive-foreground px-3 py-1 rounded-lg font-mono text-sm animate-bounce">
            -${chargeAmount.toFixed(2)}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {/* AI Agent Card */}
        <Card className="relative overflow-hidden border-dashed border-primary/30 bg-card/50 backdrop-blur-sm">
          <div className="p-6 text-center">
            <div
              className={`inline-flex items-center justify-center w-12 h-12 rounded-lg mb-4 transition-all duration-500 ${
                isGenerating ? "bg-primary/20 scale-110" : "bg-primary/10"
              }`}
            >
              <Bot
                className={`w-6 h-6 text-primary transition-all duration-500 ${isGenerating ? "animate-pulse" : ""}`}
              />
            </div>
            <h3 className="font-mono text-sm text-muted-foreground mb-1">AI AGENT</h3>
            <p className="font-mono text-xs text-foreground">Code Generation</p>

            {showCharge && (
              <div className="absolute top-4 right-4 bg-destructive text-destructive-foreground px-2 py-1 rounded text-xs font-mono animate-pulse">
                ${chargeAmount.toFixed(2)}
              </div>
            )}

            {isGenerating && <div className="absolute inset-0 bg-primary/5 animate-pulse" />}
          </div>
          <div className="absolute top-2 right-2">
            <div
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                isGenerating ? "bg-primary animate-pulse" : "bg-muted-foreground/30"
              }`}
            />
          </div>
        </Card>

        {/* Credit Account Card */}
        <Card className="relative border-dashed border-primary/30 bg-card/50 backdrop-blur-sm">
          <div className="p-6 text-center">
            <div
              className={`text-destructive font-mono text-xs mb-2 transition-all duration-300 ${
                showCharge ? "animate-pulse scale-110" : ""
              }`}
            >
              {showCharge ? `-$${chargeAmount.toFixed(2)}` : `$${(100 - balance).toFixed(2)}`}
            </div>
            <h3 className="font-mono text-sm text-muted-foreground mb-2">CREDIT ACCOUNT</h3>
            <div
              className={`text-2xl font-mono text-primary mb-1 transition-all duration-500 ${
                showCharge ? "animate-pulse" : ""
              }`}
            >
              ${balance.toFixed(2)}
            </div>
            <p className="font-mono text-xs text-muted-foreground">Available Balance</p>

            {/* Balance indicator */}
            <div className="mt-4 w-full bg-muted rounded-full h-1">
              <div
                className={`h-1 rounded-full transition-all duration-1000 ease-out ${
                  balance <= 10 ? "bg-destructive animate-pulse" : "bg-primary"
                }`}
                style={{ width: `${Math.max((balance / 50) * 100, 5)}%` }}
              />
            </div>
          </div>
        </Card>

        {/* Auto Recharge Card */}
        <Card className="relative border-dashed border-primary/30 bg-card/50 backdrop-blur-sm">
          <div className="p-6 text-center">
            <div
              className={`inline-flex items-center justify-center w-12 h-12 rounded-lg mb-4 transition-all duration-500 ${
                isRecharging ? "bg-primary/30 scale-110" : "bg-primary/10"
              }`}
            >
              <CreditCard className={`w-6 h-6 text-primary ${isRecharging ? "animate-spin" : ""}`} />
            </div>
            <h3 className="font-mono text-sm text-primary mb-1">AUTO RECHARGE: ENABLED</h3>
            <p className="font-mono text-xs text-muted-foreground">Below $10 → +${rechargeAmount}</p>

            {(balance <= 10 || isRecharging) && (
              <div className="absolute inset-0 bg-primary/10 animate-pulse rounded-lg" />
            )}

            {isRecharging && (
              <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-2 py-1 rounded text-xs font-mono animate-bounce">
                +${rechargeAmount}
              </div>
            )}
          </div>
          <div className="absolute top-2 right-2">
            <Zap
              className={`w-4 h-4 transition-all duration-300 ${
                balance <= 10 || isRecharging ? "text-primary animate-pulse" : "text-muted-foreground/30"
              }`}
            />
          </div>
        </Card>
      </div>
    </div>
  )
}
