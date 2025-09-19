"use client"

export function BillingPhilosophy() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-mono font-bold text-white mb-6 text-balance">
            BILLING, THE WAY IT SHOULD BE
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            We believe the way you charge and get paid should be based on real outcomes.
          </p>
        </div>

        <div className="mb-16">
          <blockquote className="border-l-4 border-primary pl-6 text-lg italic text-muted-foreground max-w-2xl mx-auto">
            In the future, you'll bill for results and be paid in real time.
            <br />
            Fair, transparent and instant, wherever your customers are.
          </blockquote>
        </div>

        <p className="text-center text-muted-foreground mb-16 max-w-2xl mx-auto">
          This belief shapes everything we do at Credyt. Especially how we price.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="border border-border/50 rounded-lg p-8 bg-card/20 backdrop-blur-sm">
            <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-6">
              <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-mono font-semibold text-white mb-4">PAY WHEN YOU GET PAID</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Non-active customers cost you nothing. If you're not billing, you're not billed.
            </p>
          </div>

          <div className="border border-border/50 rounded-lg p-8 bg-card/20 backdrop-blur-sm">
            <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-6">
              <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-mono font-semibold text-white mb-4">NO PAYMENT MARKUP</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              We don't clip the ticket. All PSP fees are passed through directly, with no added margin.
            </p>
          </div>

          <div className="border border-border/50 rounded-lg p-8 bg-card/20 backdrop-blur-sm">
            <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-6">
              <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="text-xl font-mono font-semibold text-white mb-4">WE BILL LIKE YOU DO</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              We price based on real usage and active wallets. You get the same visibility into our costs.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
