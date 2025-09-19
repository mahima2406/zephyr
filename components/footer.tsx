export function Footer() {
  return (
    <footer className="py-16 px-6 border-t border-border">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-2xl font-bold mb-4">Zephyr</h2>
          <p className="text-muted-foreground">A new kind of billing, built for AI.</p>
        </div>
        
        <div className="flex flex-col md:flex-row justify-center items-center space-y-4 md:space-y-0 md:space-x-8 mb-8">
          <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
            Privacy
          </a>
          <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
            Contact
          </a>
          <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
            LinkedIn
          </a>
        </div>
        
        <div className="text-center text-sm text-muted-foreground">
          <p className="mb-2">© 2025 Revenew Technologies, Inc. All rights reserved.</p>
          <p>Zephyr™ is a product of Revenew Technologies, Inc.</p>
        </div>
      </div>
    </footer>
  )
}
