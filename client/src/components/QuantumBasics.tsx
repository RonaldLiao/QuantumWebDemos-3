import { Card } from "@/components/ui/card";
import { Layers, Zap, Target, Activity } from "lucide-react";

const concepts = [
  {
    icon: Layers,
    title: "Superposition",
    description: "Quantum bits can exist in multiple states simultaneously, enabling parallel computation of possibilities."
  },
  {
    icon: Zap,
    title: "Entanglement",
    description: "Quantum particles become correlated, where measuring one instantly affects the other, regardless of distance."
  },
  {
    icon: Target,
    title: "Interference",
    description: "Quantum states can amplify correct answers and cancel out incorrect ones through wave-like behavior."
  },
  {
    icon: Activity,
    title: "Measurement",
    description: "Observing a quantum state causes it to collapse into a definite classical state, revealing the result."
  }
];

export function QuantumBasics() {
  return (
    <section id="basics" className="py-16 md:py-24 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">What is Quantum Computing?</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Quantum computing harnesses the strange properties of quantum mechanics to process information 
            in fundamentally new ways, solving problems that are impossible for classical computers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {concepts.map((concept, index) => {
            const Icon = concept.icon;
            return (
              <Card key={index} className="p-8 hover-elevate" data-testid={`card-concept-${index}`}>
                <div className="mb-4">
                  <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold mb-3">{concept.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {concept.description}
                </p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
