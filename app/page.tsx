import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center p-8 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary/20 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-4xl w-full text-center space-y-8 z-10">
        <div className="space-y-4">
          <h1 className="text-6xl md:text-8xl font-bold tracking-tighter bg-gradient-to-br from-foreground to-muted-foreground bg-clip-text text-transparent">
            OtoGraph
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto font-light">
            The Professional PDF Portfolio Builder. <br />
            <span className="text-primary font-medium">Drag. Drop. Design. Export.</span>
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-12">
          <Link href="/editor" className="px-8 py-4 bg-primary text-primary-foreground rounded-full text-lg font-semibold hover:opacity-90 transition-opacity shadow-lg shadow-primary/25 cursor-pointer">
            Start Creating
          </Link>
          <Link href="/templates" className="px-8 py-4 bg-secondary text-secondary-foreground rounded-full text-lg font-medium hover:bg-secondary/80 transition-colors cursor-pointer border border-border">
            View Templates
          </Link>
        </div>
      </div>

      <footer className="absolute bottom-8 text-sm text-muted-foreground opacity-60">
        © 2026 OtoGraph. Built for Creatives.
      </footer>
    </main>
  );
}
