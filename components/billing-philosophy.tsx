export function BillingPhilosophy() {
  return (
    <section className="py-24 px-6 bg-stone-950/40">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
            Billing, the way it should be
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            We believe the way you charge and get paid should be based on real outcomes.
          </p>
        </div>

        <div className="mb-16">
          <blockquote className="border-l-4 border-primary pl-6 text-lg italic text-muted-foreground max-w-4xl mx-auto">
            In the future, you'll bill for results and be paid in real time.<br />
            Fair, transparent and instant, wherever your customers are.
          </blockquote>
        </div>

        <p className="text-center text-muted-foreground mb-16 max-w-2xl mx-auto">
          This belief shapes everything we do at Zephyr. Especially how we price.
        </p>

        <div className="grid md:grid-cols-3 gap-12">
          <div className="text-center">
            <h3 className="text-xl font-semibold mb-4">Pay when you get paid</h3>
            <p className="text-muted-foreground text-sm leading-relaxed mb-8">
              Non-active customers cost you nothing. If you're not billing, you're not billed.
            </p>
          </div>

          <div className="text-center">
            
            <p className="text-muted-foreground text-sm leading-relaxed">
              We don't clip the ticket. All PSP fees are passed through directly, with no added margin.
            </p>
          </div>

          <div className="text-center">
            
            <p className="text-muted-foreground text-sm leading-relaxed">
              We price based on real usage and active wallets. You get the same visibility your own customers do.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
