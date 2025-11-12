import { CircuitVisualizer } from "./CircuitVisualizer";
import { SuperpositionDemo } from "./SuperpositionDemo";
import { EntanglementDemo } from "./EntanglementDemo";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function DemoSection() {
  return (
    <section id="demos" className="py-16 md:py-24 px-6 md:px-12 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Interactive Quantum Demonstrations</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Experience quantum computing concepts firsthand through interactive simulations
          </p>
        </div>

        <Tabs defaultValue="circuit" className="w-full">
          <TabsList className="grid w-full max-w-2xl mx-auto grid-cols-3 mb-8">
            <TabsTrigger value="circuit" data-testid="tab-circuit">
              Circuit Builder
            </TabsTrigger>
            <TabsTrigger value="superposition" data-testid="tab-superposition">
              Superposition
            </TabsTrigger>
            <TabsTrigger value="entanglement" data-testid="tab-entanglement">
              Entanglement
            </TabsTrigger>
          </TabsList>

          <TabsContent value="circuit">
            <CircuitVisualizer />
          </TabsContent>

          <TabsContent value="superposition">
            <SuperpositionDemo />
          </TabsContent>

          <TabsContent value="entanglement">
            <EntanglementDemo />
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
