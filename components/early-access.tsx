"use client"

export function EarlyAccess() {
  return (
    <section className="py-24 px-6 bg-white text-black">
      <div className="max-w-6xl mx-auto text-center">
        <div className="inline-block px-4 py-2 bg-primary/20 text-primary rounded-full text-sm font-mono mb-8">
          LIMITED INVITES AVAILABLE
        </div>

        <h2 className="text-4xl md:text-5xl font-mono font-bold mb-8 text-balance">JOIN THE EARLY ACCESS PROGRAM</h2>

        <p className="text-lg text-gray-600 mb-4 max-w-3xl mx-auto">
          We're onboarding a select group of AI teams ahead of launch.
        </p>
        <p className="text-lg text-gray-600 mb-16 max-w-3xl mx-auto">
          Get exclusive access to Credyt, help shape the roadmap, and access exclusive early-stage benefits.
        </p>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="border border-gray-200 rounded-lg p-8 bg-white">
            <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-6 mx-auto">
              <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="text-xl font-mono font-semibold mb-4">EARLY ACCESS</h3>
            <p className="text-gray-600 text-sm leading-relaxed">Early access to product previews and updates</p>
          </div>

          <div className="border border-gray-200 rounded-lg p-8 bg-white">
            <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-6 mx-auto">
              <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"
                />
              </svg>
            </div>
            <h3 className="text-xl font-mono font-semibold mb-4">FREE CREDITS</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Free credits for early-stage and pre-revenue startups
            </p>
          </div>

          <div className="border border-gray-200 rounded-lg p-8 bg-white">
            <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-6 mx-auto">
              <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-mono font-semibold mb-4">DEDICATED SUPPORT</h3>
            <p className="text-gray-600 text-sm leading-relaxed">Dedicated support from the Credyt team</p>
          </div>
        </div>

        <p className="text-gray-600 mb-8">Join early adopters building on top of OpenAI, Anthropic, and more.</p>

        <button className="bg-black text-white px-8 py-3 rounded-lg font-mono hover:bg-gray-800 transition-colors">
          REQUEST EARLY ACCESS
        </button>
      </div>
    </section>
  )
}
