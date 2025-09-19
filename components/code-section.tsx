export function CodeSection() {
  return (
    <section className="py-20 px-6 bg-secondary/30">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="bg-card border border-border rounded-lg overflow-hidden">
            <div className="bg-secondary px-4 py-2 border-b border-border">
              <div className="text-xs text-muted-foreground">TRACK BILLING USAGE</div>
            </div>
            <div className="p-4 font-mono text-sm">
              <div className="text-primary">credyt.bill</div>
              <div className="text-muted-foreground ml-4">{'customer="user_1234",'}</div>
              <div className="text-muted-foreground ml-4">{'product="gpt-4",'}</div>
              <div className="text-muted-foreground ml-4">{"amount=0.002,"}</div>
              <div className="text-muted-foreground ml-4">{"metadata={{"}</div>
              <div className="text-muted-foreground ml-8">{'"model": "gpt-4"'}</div>
              <div className="text-muted-foreground ml-4">{"}"}</div>
              <div className="text-muted-foreground">{")"}</div>
            </div>

            <div className="bg-secondary/50 px-4 py-2 border-t border-border">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 rounded-full bg-red-500"></div>
                <div className="text-xs text-muted-foreground">ERROR</div>
              </div>
              <div className="text-xs text-red-400 mt-1">Insufficient balance for user_1234</div>
            </div>

            <div className="bg-primary/10 px-4 py-2 border-t border-primary/20">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 rounded-full bg-primary"></div>
                <div className="text-xs text-primary">PAID SUCCESSFULLY</div>
              </div>
              <div className="text-xs text-muted-foreground mt-1">
                {"Balance: $194.32 → $194.318 • Tokens: 1,247 → 1,248"}
              </div>
              <div className="text-xs text-muted-foreground">Total: $0.002</div>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-6">FLEXIBLE PRICING ENGINE</h3>
            <p className="text-muted-foreground mb-8">
              Define event-based, dimensional pricing models that align with your product outcomes. Test and adapt
              strategies without hardcoding pricing logic. Just ship, deploy, and iterate powered by real data.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
