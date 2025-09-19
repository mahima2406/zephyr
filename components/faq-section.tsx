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
      question: "How is Credyt different from existing billing solutions?",
      answer:
        "Most billing systems were designed for SaaS subscriptions and invoice-first models. They do not natively support wallets, credits, or real-time usage. That means AI companies often stitch together their own credit logic, customer portals, and reconciliation flows. Credyt is wallet-native and real time by design. Customers get balances, credits, and top-ups out of the box, while you stay in control of pricing and cash flow.",
    },
    {
      question: "Why does wallet-native billing matter for AI platforms?",
      answer:
        "AI workloads require real-time billing and flexible payment models that traditional subscription systems can't handle effectively.",
    },
    {
      question: "Why is real-time billing so important for AI?",
      answer:
        "AI usage is unpredictable and costs can vary dramatically. Real-time billing ensures you're never fronting expenses on behalf of your customers.",
    },
  ]

  return (
    <section className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-mono font-bold text-white text-center mb-16">
          FREQUENTLY ASKED QUESTIONS
        </h2>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="border border-border/50 rounded-lg bg-card/20 backdrop-blur-sm overflow-hidden">
              <button
                className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-card/10 transition-colors"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="font-mono text-white">{faq.question}</span>
                <svg
                  className={`w-5 h-5 text-primary transition-transform ${openIndex === index ? "rotate-180" : ""}`}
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
