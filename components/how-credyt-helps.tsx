export function HowCredytHelps() {
  return (
    <section className="py-20 px-6">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">HOW CREDYT HELPS</h2>
          <p className="text-sm text-muted-foreground max-w-2xl mx-auto">
            BUILT FOR USAGE-BASED, CREDIT-FUNDED MONETIZATION
          </p>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            Credyt combines real-time billing logic, programmatic multi-asset wallets, and a branded customer portal so
            you can launch and scale without building it all yourself.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h3 className="text-xl font-bold mb-6">WALLET-NATIVE ARCHITECTURE</h3>
            <p className="text-muted-foreground mb-8">
              Every customer has a high-performance wallet with support for balances, credits, overrafts, and discounts.
            </p>
            <p className="text-muted-foreground">Billing becomes instant and programmable.</p>
          </div>

          <div className="bg-card border border-border rounded-lg p-6">
            <div className="bg-secondary rounded-lg p-4 mb-4">
              <div className="text-xs text-muted-foreground mb-2">WALLET • BALANCE</div>
              <div className="text-2xl font-bold text-primary">$194.32</div>
              <div className="text-xs text-muted-foreground">Current Balance</div>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between items-center py-2 border-b border-border">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 rounded-full bg-primary"></div>
                  <span className="text-sm">Available</span>
                </div>
                <span className="text-sm text-primary">$194.32</span>
              </div>

              <div className="flex justify-between items-center py-2 border-b border-border">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 rounded-full bg-muted-foreground"></div>
                  <span className="text-sm">Pending</span>
                </div>
                <span className="text-sm">$20.40</span>
              </div>

              <div className="flex justify-between items-center py-2 border-b border-border">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 rounded-full bg-muted-foreground"></div>
                  <span className="text-sm">Reserved</span>
                </div>
                <span className="text-sm">$25.00</span>
              </div>
            </div>

            <div className="mt-6 space-y-2">
              <div className="text-xs text-muted-foreground">MONTHLY ESTIMATE</div>
              <div className="text-sm">14 DAYS</div>
              <div className="text-xs text-muted-foreground">Based on daily usage of $13.88</div>
            </div>

            <div className="mt-4 flex space-x-2">
              <button className="flex-1 bg-secondary text-secondary-foreground py-2 px-4 rounded text-sm">
                TOP UP
              </button>
              <button className="flex-1 bg-primary text-primary-foreground py-2 px-4 rounded text-sm">
                ENABLE AUTO RECHARGE
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
