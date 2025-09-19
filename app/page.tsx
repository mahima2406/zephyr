import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { BillingRebootSection } from "@/components/billing-reboot-section"
import { EarlyAccess } from "@/components/early-access"
import { BillingPhilosophy } from "@/components/billing-philosophy"
import { FAQSection } from "@/components/faq-section"
import { Footer } from "@/components/footer"
import { HowZephyrHelps } from "@/components/how-credyt-helps"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <BillingRebootSection />
      <HowZephyrHelps />
      <EarlyAccess />
      <BillingPhilosophy />
      <FAQSection />
      <Footer />
    </main>
  )
}
