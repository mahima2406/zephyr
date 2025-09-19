export function CurrentBalance() {
  return (
    <section className="py-20 px-6 bg-secondary/30">
      <div className="container mx-auto text-center">
        <div className="max-w-md mx-auto bg-card border border-border rounded-lg p-6">
          <div className="text-xs text-muted-foreground mb-4">CURRENT BALANCE</div>
          <div className="text-4xl font-bold text-primary mb-2">$39.78</div>
          <div className="text-xs text-muted-foreground mb-6">← COMMIT USAGE</div>

          <div className="space-y-2 text-left">
            <div className="flex justify-between text-sm">
              <span>←</span>
              <span>-</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
