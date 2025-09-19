import { Button } from "@/components/ui/button"

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-8">
          <div className="text-xl font-bold text-foreground">Zephyr</div>
        </div>
        <Button variant="outline" size="sm" className="text-xs bg-transparent border-primary/30 text-primary hover:bg-primary/10">
          Sign up
        </Button>
      </div>
    </header>
  )
}
