import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { FeaturesSection } from "@/components/features-section"
import { HowCredytHelps } from "@/components/how-credyt-helps"
import { CodeSection } from "@/components/code-section"
import { RealTimeBilling } from "@/components/real-time-billing"
import { CurrentBalance } from "@/components/current-balance"
import { BillingPhilosophy } from "@/components/billing-philosophy"
import { WalletArchitecture } from "@/components/wallet-architecture"
import { FlexiblePricing } from "@/components/flexible-pricing"
import { ProfitabilityDashboard } from "@/components/profitability-dashboard"
import { FAQSection } from "@/components/faq-section"
import { EarlyAccess } from "@/components/early-access"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <FeaturesSection />
      <HowCredytHelps />
      <CodeSection />
      <BillingPhilosophy />
      <WalletArchitecture />
      <FlexiblePricing />
      <RealTimeBilling />
      <ProfitabilityDashboard />
      <FAQSection />
      <EarlyAccess />
      <CurrentBalance />
    </main>
  )
}
