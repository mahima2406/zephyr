"use client"

import { useState, useEffect } from "react"

export function FlexiblePricing() {
  const [isMatched, setIsMatched] = useState(false)
  const [calculatedFee, setCalculatedFee] = useState(0.04)

  useEffect(() => {
    const interval = setInterval(() => {
      setIsMatched(!isMatched)
      setCalculatedFee((prev) => prev + (Math.random() - 0.5) * 0.01)
    }, 4000)

    return () => clearInterval(interval)
  }, [isMatched])

  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div className="space-y-8">
            <div className="bg-card/20 backdrop-blur-sm border border-border/50 rounded-lg p-6 font-mono text-sm">
              <div className="text-primary mb-2">// Track billable usage</div>
              <div className="space-y-1 text-muted-foreground">
                <div>Zephyr.bill(</div>
                <div className="pl-4">event_type="chat_completed",</div>
                <div className="pl-4">customer="cust_1234d",</div>
                <div className="pl-4">data={`{`}</div>
                <div className="pl-8">"input_tokens": 1234,</div>
                <div className="pl-8">"output_tokens": 1255,</div>
                <div className="pl-8">"model": "gpt-4"</div>
                <div className="pl-4">{`}`},</div>
                <div>)</div>
              </div>
            </div>

            <div className="space-y-4">
              <div
                className={`border rounded-lg p-4 transition-all duration-500 ${
                  isMatched ? "border-red-500 bg-red-500/10" : "border-border/50 bg-card/20"
                }`}
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className={`w-2 h-2 rounded-full ${isMatched ? "bg-red-500" : "bg-muted-foreground"}`}></div>
                  <span className="text-sm font-mono">NO MATCH</span>
                </div>
                <div className="text-xs text-muted-foreground font-mono">
                  Model: claude-opus-4.1
                  <br />
                  $15.00/1M input • 5% $0.75/1M output
                </div>
              </div>

              <div
                className={`border rounded-lg p-4 transition-all duration-500 ${
                  !isMatched ? "border-primary bg-primary/10" : "border-border/50 bg-card/20"
                }`}
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className={`w-2 h-2 rounded-full ${!isMatched ? "bg-primary" : "bg-muted-foreground"}`}></div>
                  <span className="text-sm font-mono">MATCHED</span>
                </div>
                <div className="text-xs text-muted-foreground font-mono">
                  Model: gpt-4-3
                  <br />
                  $3.00/1M input • $12.00/1M output
                </div>
              </div>

              <div className="bg-primary text-black rounded-lg p-4">
                <div className="font-mono font-bold mb-2">FEES CALCULATED</div>
                <div className="text-sm font-mono space-y-1">
                  <div>Input Tokens: 1,234 × $3.00/1M = $0.00370</div>
                  <div>Output Tokens: 1,255 × $12.00/1M = $0.01506</div>
                  <div className="border-t border-black/20 pt-2 mt-2">
                    <strong>Total: ${calculatedFee.toFixed(2)}</strong>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-4xl md:text-5xl font-mono font-bold text-white mb-8">FLEXIBLE PRICING ENGINE</h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Define event-based, dimensional pricing models that align with your product outcomes. Test and adapt
              strategies without hardcoding pricing logic.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Just send usage events and Zephyr handles the rest.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
