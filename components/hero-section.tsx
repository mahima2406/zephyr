import { Button } from "@/components/ui/button"
import { AnimatedWalletPreview } from "@/components/animated-wallet-preview"

export function HeroSection() {
  return (
    <section className="pt-32 pb-20 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/10 animate-pulse" />

      <div className="container mx-auto text-center relative z-10">
        <div className="mb-8">
          <span className="text-xs text-primary bg-primary/10 px-4 py-2 rounded-full border border-primary/20 font-mono tracking-wider">
            WALLET AS A SERVICE
          </span>
        </div>

        <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance font-mono">
          ENTERPRISE WALLET
          <br />
          <span className="text-primary">INFRASTRUCTURE</span>
        </h1>

        <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto text-balance">
          Deploy production-ready wallet infrastructure in minutes. Real-time billing, auto-recharge, and usage tracking
          built for AI workloads and high-frequency transactions.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90 font-mono">START BUILDING</Button>
          <Button
            variant="outline"
            className="border-primary/30 text-primary hover:bg-primary/10 font-mono bg-transparent"
          >
            VIEW DOCS
          </Button>
        </div>

        <AnimatedWalletPreview />
      </div>
    </section>
  )
}
