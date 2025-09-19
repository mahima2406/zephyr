"use client"

import { useState, useEffect } from "react"
import { AnimatedActivityStream } from "@/components/animated-activity-stream"

export function HowZephyrHelps() {
  const [balance, setBalance] = useState(39.75)
  const [todayImages, setTodayImages] = useState(47)
  const [todayCost, setTodayCost] = useState(2.35)
  const [monthSpend, setMonthSpend] = useState(67.25)
  const [monthImages, setMonthImages] = useState(1345)

  return (
    <section className="py-24 px-6">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">How Zephyr helps</h2>
          <h3 className="text-2xl md:text-3xl font-bold mb-6">Built for usage-based, credit-funded monetization</h3>
          <p className="text-lg text-muted-foreground max-w-4xl mx-auto">
            Zephyr combines real-time billing logic, programmable multi-asset wallets, and a branded customer portal so you can launch and scale without building it all yourself.
          </p>
        </div>

        <div className="space-y-24">
          {/* Real-time Billing */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <h3 className="text-xl font-semibold mb-4">Real-time Billing</h3>
              <p className="text-muted-foreground mb-6">
                Charge customers as usage happens. Trigger top-ups instantly based on predefined thresholds. Bill in real time to match the costs of your AI workloads, so you are never fronting expenses on behalf of your customers.
              </p>
            </div>
            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-center gap-2 mb-4">
                <h4 className="text-sm font-medium">ACTIVITY STREAM</h4>
                <span className="text-xs bg-green-500/20 text-green-400 px-2 py-1 rounded">LIVE</span>
              </div>
              <AnimatedActivityStream />
            </div>
          </div>

          {/* Customer Billing Portal */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div className="bg-card border border-border rounded-lg p-6">
              <div className="mb-6">
                <h4 className="text-lg font-semibold">Current Balance ${balance.toFixed(2)}</h4>
                <p className="text-sm text-muted-foreground">Credit Usage</p>
              </div>
              
              <div className="space-y-6">
                <div>
                  <h5 className="text-sm font-medium mb-3">Today's Usage</h5>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Images Generated:</span>
                      <span>{todayImages}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Total Cost:</span>
                      <span>${todayCost.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Avg Cost/Image:</span>
                      <span>${(todayCost / todayImages).toFixed(2)}</span>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h5 className="text-sm font-medium mb-3">Month-to-date</h5>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Total Spend:</span>
                      <span>${monthSpend.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Images Generated:</span>
                      <span>{monthImages.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Top-ups This Month:</span>
                      <span>2 × $25</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Avg Daily Spend:</span>
                      <span>$2.17</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <button className="w-full mt-6 bg-primary text-primary-foreground py-2 px-4 rounded text-sm">
                Top up Wallet
              </button>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-4">Customer Billing Portal</h3>
              <p className="text-muted-foreground">
                Ship an OpenAI-like branded portal with real-time balances, usage tracking, and top-ups.
              </p>
              <p className="text-muted-foreground mt-4 font-medium">
                No frontend work required.
              </p>
            </div>
          </div>

          {/* Wallet-native Architecture */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <h3 className="text-xl font-semibold mb-4">Wallet-native Architecture</h3>
              <p className="text-muted-foreground mb-6">
                Every customer has a high-performance wallet with support for balances, credits, overdrafts, and reserves.
              </p>
              <p className="text-muted-foreground font-medium">
                Billing becomes instant and programmable.
              </p>
            </div>
            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-center space-x-1 mb-6">
                <div className="w-8 h-8 bg-blue-500 rounded text-white text-xs flex items-center justify-center font-mono">USD</div>
                <div className="w-8 h-8 bg-green-500 rounded text-white text-xs flex items-center justify-center font-mono">Zephyr</div>
                <div className="w-8 h-8 bg-purple-500 rounded text-white text-xs flex items-center justify-center font-mono">VIDGEN</div>
              </div>
              
              <div className="mb-6">
                <div className="text-2xl font-bold">$194.32</div>
                <div className="text-sm text-muted-foreground">Total USD Balance</div>
              </div>
              
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span>Available</span>
                  </div>
                  <span className="font-medium">$174.32</span>
                </div>
                <div className="flex justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                    <span>Pending</span>
                  </div>
                  <span>$100.00</span>
                </div>
                <div className="flex justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-gray-500 rounded-full"></div>
                    <span>Reserve</span>
                  </div>
                  <span>$20.00</span>
                </div>
              </div>
              
              <div className="border-t border-border mt-6 pt-6">
                <div className="text-sm font-medium mb-2">Runway Estimate</div>
                <div className="text-2xl font-bold">14 DAYS</div>
                <div className="text-xs text-muted-foreground mb-4">Based on avg. daily usage of $12.45</div>
                
                <div className="flex space-x-2">
                  <button className="flex-1 bg-secondary text-secondary-foreground py-2 px-4 rounded text-sm">
                    Top Up
                  </button>
                  <button className="flex-1 bg-primary text-primary-foreground py-2 px-4 rounded text-sm">
                    Enable Auto Recharge
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Flexible Pricing Engine */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div className="bg-card border border-border rounded-lg p-6">
              <div className="font-mono text-sm mb-4">
                <div className="text-green-400 mb-2"># Track billable usage</div>
                <div className="mb-2">
                  <span className="text-blue-400">Zephyr</span>.<span className="text-yellow-400">bill</span>(
                </div>
                <div className="ml-4 space-y-1">
                  <div><span className="text-green-400">event_type</span>=<span className="text-orange-400">"chat_completed"</span>,</div>
                  <div><span className="text-green-400">customer</span>=<span className="text-orange-400">"cust_12x4df"</span>,</div>
                  <div><span className="text-green-400">data</span>={`{`}</div>
                  <div className="ml-4 space-y-1">
                    <div><span className="text-orange-400">"input_tokens"</span>: 1354,</div>
                    <div><span className="text-orange-400">"output_tokens"</span>: 3255,</div>
                    <div><span className="text-orange-400">"model"</span>: <span className="text-orange-400">"gpt-4"</span>,</div>
                  </div>
                  <div>{`}`}</div>
                </div>
                <div>)</div>
              </div>
              
              <div className="text-center py-2">
                <div className="text-lg">↓</div>
              </div>
              
              <div className="space-y-3">
                <div className="bg-red-500/10 border border-red-500/20 rounded p-3">
                  <div className="text-sm font-medium text-red-400 mb-1">No Match</div>
                  <div className="text-xs text-muted-foreground">model: claude-opus-4-1</div>
                  <div className="text-xs text-muted-foreground">$15.00/1M input • $75.00/1M output</div>
                </div>
                
                <div className="bg-green-500/10 border border-green-500/20 rounded p-3">
                  <div className="text-sm font-medium text-green-400 mb-1">MATCHED</div>
                  <div className="text-xs text-muted-foreground">model: gpt-4-1</div>
                  <div className="text-xs text-muted-foreground">$3.00/1M input • $12.00/1M output</div>
                </div>
              </div>
              
              <div className="text-center py-2">
                <div className="text-lg">↓</div>
              </div>
              
              <div className="bg-blue-500/10 border border-blue-500/20 rounded p-3">
                <div className="text-sm font-medium text-blue-400 mb-2">Fees Calculated</div>
                <div className="text-xs space-y-1">
                  <div>Input Tokens: 1,354 × $3.00/1M = $0.004062</div>
                  <div>Output Tokens: 3,255 × $12.00/1M = $0.03906</div>
                  <div className="font-medium">Total: $0.04</div>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-4">Flexible Pricing Engine</h3>
              <p className="text-muted-foreground mb-6">
                Define event-based, dimensional pricing models that align with your product outcomes. Test and adapt strategies without hardcoding pricing logic.
              </p>
              <p className="text-muted-foreground font-medium">
                Just send usage events and Zephyr handles the rest.
              </p>
            </div>
          </div>

          {/* Profitability Dashboard */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <h3 className="text-xl font-semibold mb-4">Profitability built in</h3>
              <p className="text-muted-foreground mb-6">
                Zephyr correlates both revenue and cost events against your workloads. See profitability in real time at the level of product outcomes, workloads, or customers.
              </p>
              <p className="text-muted-foreground">
                Refine pricing directly inside Zephyr. Test new tiers, adjust credits, or shift to outcome-based billing without touching code. Spot where margins are slipping and where they are strongest.
              </p>
            </div>
            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-sm font-medium">Profitability Tracking</h4>
                <span className="text-xs bg-green-500/20 text-green-400 px-2 py-1 rounded">Live</span>
              </div>
              
              <div className="mb-4">
                <h5 className="text-sm font-medium">Billed Outcomes</h5>
              </div>
              
              <div className="space-y-3 text-xs">
                <div className="grid grid-cols-4 gap-2 text-muted-foreground font-medium border-b border-border pb-2">
                  <span>Event</span>
                  <span>REV</span>
                  <span>COST</span>
                  <span>MARGIN</span>
                </div>
                
                <div className="grid grid-cols-4 gap-2">
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                    <div>
                      <div>Chat Conversation</div>
                      <div className="text-muted-foreground">GPT-3.5</div>
                    </div>
                  </div>
                  <span>$0.250</span>
                  <span>---</span>
                  <span>---</span>
                </div>
                
                <div className="grid grid-cols-4 gap-2">
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 bg-red-400 rounded-full"></div>
                    <div>
                      <div>Video Analysis</div>
                      <div className="text-muted-foreground">Claude-3</div>
                    </div>
                  </div>
                  <span>$2.500</span>
                  <span>$2.100</span>
                  <span className="text-orange-400">16%</span>
                </div>
                
                <div className="grid grid-cols-4 gap-2">
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                    <div>
                      <div>Audio Transcription</div>
                      <div className="text-muted-foreground">Whisper</div>
                    </div>
                  </div>
                  <span>$0.200</span>
                  <span>$0.080</span>
                  <span className="text-green-400">60%</span>
                </div>
                
                <div className="grid grid-cols-4 gap-2">
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                    <div>
                      <div>Image Generation</div>
                      <div className="text-muted-foreground">DALL-E 3</div>
                    </div>
                  </div>
                  <span>$1.000</span>
                  <span>$0.520</span>
                  <span className="text-green-400">48%</span>
                </div>
                
                <div className="grid grid-cols-4 gap-2">
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                    <div>
                      <div>Text Completion</div>
                      <div className="text-muted-foreground">GPT-4</div>
                    </div>
                  </div>
                  <span>$0.350</span>
                  <span>$0.150</span>
                  <span className="text-green-400">57%</span>
                </div>
                
                <div className="grid grid-cols-4 gap-2">
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                    <div>
                      <div>Code Generation</div>
                      <div className="text-muted-foreground">Codex</div>
                    </div>
                  </div>
                  <span>$1.800</span>
                  <span>$0.750</span>
                  <span className="text-green-400">58%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
