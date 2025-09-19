"use client"

import { useState } from "react"

interface FAQItem {
  question: string
  answer: string
}

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const faqs: FAQItem[] = [
    {
      question: "How is Zephyr different from existing billing solutions?",
      answer:
        "Most billing systems were designed for SaaS subscriptions and invoice-first models. They do not natively support wallets, credits, or real-time usage. That means AI companies often stitch together their own credit logic, customer portals, and reconciliation flows. Zephyr is wallet-native and real time by design. Customers get balances, credits, and top-ups out of the box, while you stay in control of pricing and cash flow.",
    },
    {
      question: "Why does wallet-native billing matter for AI platforms?",
      answer:
        "AI workloads require real-time billing and flexible payment models that traditional subscription systems can't handle effectively. Wallet-native architecture provides instant balance updates and programmable billing logic.",
    },
    {
      question: "Why is real-time billing so important for AI?",
      answer:
        "AI usage is unpredictable and costs can vary dramatically. Real-time billing ensures you're never fronting expenses on behalf of your customers while providing transparency on actual usage costs.",
    },
    {
      question: "Does Zephyr support credit-based billing?",
      answer:
        "Yes, Zephyr is built around credit-based billing with programmable wallets, automatic top-ups, and flexible balance management designed specifically for usage-based pricing models.",
    },
    {
      question: "Does Zephyr support auto top-ups and balance thresholds?",
      answer:
        "Absolutely. You can set automatic recharge thresholds and amounts, ensuring your customers never run out of credits and your service remains uninterrupted.",
    },
    {
      question: "Can Zephyr work alongside my existing billing system?",
      answer:
        "Yes, Zephyr can complement your existing infrastructure or operate as a standalone solution. We provide APIs and webhooks for seamless integration with your current stack.",
    },
    {
      question: "How long does it take to integrate Zephyr?",
      answer:
        "Most teams can get started with basic integration in a few hours. Full implementation with custom pricing models and customer portals typically takes 1-2 weeks depending on complexity.",
    },
    {
      question: "How does Zephyr charge for its service?",
      answer:
        "We practice what we preach - Zephyr uses usage-based pricing with no payment markup. You only pay for active wallets and transaction volume, with all PSP fees passed through directly.",
    },
    {
      question: "Who is Zephyr built for?",
      answer:
        "Zephyr is designed for AI companies, API-first businesses, and any platform with usage-based pricing models that need real-time billing, credit management, and customer-facing billing portals.",
    },
  ]

  return (
    <section className="py-24 px-6 bg-slate-900/50">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
          Frequently asked questions
        </h2>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="border border-border rounded-lg bg-card overflow-hidden">
              <button
                className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-muted/50 transition-colors"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="font-medium text-foreground">{faq.question}</span>
                <svg
                  className={`w-5 h-5 text-muted-foreground transition-transform ${openIndex === index ? "rotate-180" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {openIndex === index && (
                <div className="px-6 pb-4">
                  <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
