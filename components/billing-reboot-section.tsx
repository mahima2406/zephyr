export function BillingRebootSection() {
  return (
    <section className="py-24 px-6 bg-neutral-950/50">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Billing needs a reboot
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            AI startups face a new kind of pressure.
          </p>
          <p className="text-lg text-muted-foreground max-w-4xl mx-auto mt-4">
            Usage-heavy infrastructure, rising compute costs and investors expecting monetization from day one. Monthly flat fees won't cut it. To stay in control, you need to shift to real-time, usage-based pricing models that reflect the outcomes your product delivers.
          </p>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto mt-4">
            Most billing systems weren't built for this shift and the workarounds are holding you back.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-card border border-border rounded-lg p-8">
            <h3 className="text-xl font-semibold mb-4">Too rigid for credit-based pricing</h3>
            <p className="text-muted-foreground">
              Legacy tools are designed around invoicing. They can't natively support real-time usage or pre-funded credit balances. You're forced to build your own wallet logic and charge tracking.
            </p>
          </div>

          <div className="bg-card border border-border rounded-lg p-8">
            <h3 className="text-xl font-semibold mb-4">Expensive to build yourself</h3>
            <p className="text-muted-foreground">
              Creating internal systems for balance management, top-ups, and usage billing drains engineering time and slows your roadmap.
            </p>
          </div>

          <div className="bg-card border border-border rounded-lg p-8">
            <h3 className="text-xl font-semibold mb-4">Bad for your customers</h3>
            <p className="text-muted-foreground">
              When users can't see what they're spending or why, you lose trust. Support tickets go up. Revenue gets left on the table.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
