import { Card } from "@/components/ui/card"

export function FeaturesSection() {
  return (
    <section className="py-20 px-6 bg-secondary/30">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div>
            <h2 className="text-3xl font-bold mb-6">BILLING NEEDS A REBOOT</h2>
            <p className="text-muted-foreground mb-8">AI startups face a new kind of pressure.</p>
            <div className="space-y-6">
              <div>
                <p className="text-sm text-muted-foreground">
                  Usage-heavy infrastructure, rising compute costs. Non-trivial recurring monetization from day one. But
                  to survive in this new world of AI products, you need to shift to real-time, usage-based pricing
                  models that reflect the outcomes your product delivers.
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">
                  Most billing systems weren't built for this shift and the workarounds are holding you back.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <Card className="p-6 bg-card border-border">
              <div className="text-xs text-primary mb-2">01 THE SPEED FOR CREDIT-BASED PRICING</div>
              <p className="text-sm text-muted-foreground">
                Legacy tools are designed around monthly. They can't handle real-time pricing. You're forced to build
                your own billing logic and charge handling.
              </p>
            </Card>

            <Card className="p-6 bg-card border-border">
              <div className="text-xs text-primary mb-2">02 EXPENSIVE TO BUILD YOURSELF</div>
              <p className="text-sm text-muted-foreground">
                Creating internal systems for balance management. You only get basic billing setup engineering time you
                could spend building your core product.
              </p>
            </Card>

            <Card className="p-6 bg-card border-border">
              <div className="text-xs text-primary mb-2">03 BAD FOR YOUR CUSTOMERS</div>
              <p className="text-sm text-muted-foreground">
                When users can't see what they're spending in real, you lose trust. Surprise bills go up. Revenue and
                LTV go down.
              </p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
