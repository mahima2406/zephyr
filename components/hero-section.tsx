import { Button } from "@/components/ui/button"
import { AnimatedWalletPreview } from "@/components/animated-wallet-preview"

export function HeroSection() {
  return (
    <section className="pt-32 pb-20 px-6 relative overflow-hidden bg-zinc-950/40">
      <div className="container mx-auto text-center relative z-10">
        <div className="mb-8">
          <span className="text-xs text-muted-foreground bg-muted px-4 py-2 rounded-full border border-border font-mono tracking-wider">
            Launching Soon
          </span>
        </div>

        <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance">
          Real-time billing built for AI
        </h1>

        <p className="text-lg text-muted-foreground mb-8 max-w-3xl mx-auto text-balance">
          Zephyr is a wallet-native monetization engine built for AI.<br />
          Price in any currency unit, charge for usage in real time and ship an optimal customer billing experience with minimal effort.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90">Get Early Access</Button>
        </div>

        <AnimatedWalletPreview />
      </div>
    </section>
  )
}
