import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";

export function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-background"></div>
      
      <div className="absolute inset-0 overflow-hidden opacity-20">
        <svg className="absolute w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="circuit-pattern" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
              <circle cx="20" cy="20" r="2" fill="hsl(var(--primary))" opacity="0.5"/>
              <circle cx="80" cy="20" r="2" fill="hsl(var(--primary))" opacity="0.5"/>
              <circle cx="20" cy="80" r="2" fill="hsl(var(--primary))" opacity="0.5"/>
              <circle cx="80" cy="80" r="2" fill="hsl(var(--primary))" opacity="0.5"/>
              <line x1="20" y1="20" x2="80" y2="20" stroke="hsl(var(--primary))" strokeWidth="1" opacity="0.3"/>
              <line x1="20" y1="80" x2="80" y2="80" stroke="hsl(var(--primary))" strokeWidth="1" opacity="0.3"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#circuit-pattern)"/>
        </svg>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-12 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8">
          <Sparkles className="w-4 h-4 text-primary" />
          <span className="text-sm font-medium text-foreground">Built with Qiskit • IBM Quantum SDK</span>
        </div>

        <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-6">
          Explore the Future of
          <span className="block text-primary mt-2">Quantum Computing</span>
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto mb-12">
          Dive into interactive demonstrations of quantum phenomena. Experience superposition, 
          entanglement, and quantum algorithms through real-time visualizations powered by Qiskit.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <Button 
            size="lg" 
            className="gap-2"
            onClick={() => scrollToSection('demos')}
            data-testid="button-explore-demos"
          >
            Explore Quantum Demos
            <ArrowRight className="w-4 h-4" />
          </Button>
          <Button 
            size="lg" 
            variant="outline"
            onClick={() => scrollToSection('basics')}
            data-testid="button-learn-basics"
          >
            Learn the Basics
          </Button>
        </div>
      </div>
    </section>
  );
}
