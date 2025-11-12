import { Hero } from "@/components/Hero";
import { QuantumBasics } from "@/components/QuantumBasics";
import { DemoSection } from "@/components/DemoSection";
import { Footer } from "@/components/Footer";
import { ThemeToggle } from "@/components/ThemeToggle";

export default function Home() {
  return (
    <div className="min-h-screen">
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border">
        <div className="max-w-7xl mx-auto px-6 md:px-12 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-md bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">Q</span>
            </div>
            <span className="font-semibold text-lg">Quantum Explorer</span>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <main className="pt-16">
        <Hero />
        <QuantumBasics />
        <DemoSection />
        <Footer />
      </main>
    </div>
  );
}
