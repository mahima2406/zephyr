export function RealTimeBilling() {
  return (
    <section className="py-20 px-6">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h3 className="text-xl font-bold mb-6">REAL-TIME BILLING</h3>
            <p className="text-muted-foreground mb-8">
              Charge customers as usage happens. Trigger low-UX instantly based on account thresholds. Stay in control
              of revenue per user flow without delay.
            </p>
          </div>

          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="text-xs text-muted-foreground">BILLING EVENTS</div>
              <div className="flex space-x-2">
                <div className="text-xs bg-secondary px-2 py-1 rounded">LIVE</div>
                <div className="text-xs bg-secondary px-2 py-1 rounded">WALLET</div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between items-center py-2 border-b border-border">
                <div>
                  <div className="text-sm">Current Balance</div>
                  <div className="text-xs text-muted-foreground">Auto-recharge</div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-primary">$5.99</div>
                  <div className="text-xs text-muted-foreground">$10.00</div>
                </div>
              </div>

              <div className="flex justify-between items-center py-2 border-b border-border">
                <div>
                  <div className="text-sm">API Usage</div>
                  <div className="text-xs text-muted-foreground">Real-time per usage</div>
                </div>
                <div className="text-right">
                  <div className="text-sm">-$0.12</div>
                </div>
              </div>

              <div className="flex justify-between items-center py-2">
                <div>
                  <div className="text-sm">Compute Cost for model</div>
                </div>
                <div className="text-right">
                  <div className="text-sm">-$12.00</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
