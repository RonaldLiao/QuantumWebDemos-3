import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Play, RotateCcw } from "lucide-react";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import type { CircuitResult } from "@shared/schema";

type Gate = "H" | "X" | "Y" | "Z" | "CNOT";

interface CircuitGate {
  id: string;
  type: Gate;
  qubit: number;
  position: number;
  target?: number;
}

const gates = [
  { type: "H" as Gate, name: "Hadamard", description: "Creates superposition" },
  { type: "X" as Gate, name: "Pauli-X", description: "Bit flip (NOT gate)" },
  { type: "Y" as Gate, name: "Pauli-Y", description: "Bit and phase flip" },
  { type: "Z" as Gate, name: "Pauli-Z", description: "Phase flip" },
  { type: "CNOT" as Gate, name: "CNOT", description: "Controlled NOT gate" },
];

export function CircuitVisualizer() {
  const [selectedGate, setSelectedGate] = useState<Gate | null>(null);
  const [circuitGates, setCircuitGates] = useState<CircuitGate[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [results, setResults] = useState<{ state: string; probability: number }[]>([]);

  const executeCircuitMutation = useMutation({
    mutationFn: async (gates: CircuitGate[]) => {
      const payload = {
        gates: gates.map(g => ({
          type: g.type,
          qubit: g.qubit,
          position: g.position,
          target: g.target
        })),
        shots: 1000
      };
      return apiRequest<CircuitResult>("/api/quantum/execute", {
        method: "POST",
        body: JSON.stringify(payload),
        headers: { "Content-Type": "application/json" }
      });
    },
    onSuccess: (data) => {
      const total = Object.values(data.counts).reduce((sum, count) => sum + count, 0);
      const formattedResults = Object.entries(data.counts).map(([state, count]) => ({
        state: `|${state}⟩`,
        probability: (count / total) * 100
      }));
      setResults(formattedResults.sort((a, b) => b.probability - a.probability));
      setIsRunning(false);
    },
    onError: (error) => {
      console.error('Circuit execution failed:', error);
      setIsRunning(false);
    }
  });

  const handleRun = () => {
    if (circuitGates.length === 0) return;
    setIsRunning(true);
    executeCircuitMutation.mutate(circuitGates);
  };

  const handleReset = () => {
    setCircuitGates([]);
    setResults([]);
    setSelectedGate(null);
    console.log('Circuit reset');
  };

  const addGate = (qubit: number, position: number) => {
    if (!selectedGate) return;
    
    const newGate: CircuitGate = {
      id: `${Date.now()}-${Math.random()}`,
      type: selectedGate,
      qubit,
      position,
      target: selectedGate === "CNOT" ? (qubit === 0 ? 1 : 0) : undefined
    };
    
    setCircuitGates([...circuitGates, newGate]);
    console.log(`Added ${selectedGate} gate to qubit ${qubit} at position ${position}`);
  };

  return (
    <Card className="p-8">
      <div className="mb-6">
        <h3 className="text-xl md:text-2xl font-semibold mb-2">Quantum Circuit Builder</h3>
        <p className="text-sm text-muted-foreground mb-4">
          Select a gate and click on the circuit grid to build your quantum circuit
        </p>
        <div className="bg-muted/30 rounded-md p-4 space-y-2">
          <p className="text-sm font-medium">How to use:</p>
          <ol className="text-sm text-muted-foreground space-y-1 list-decimal list-inside">
            <li>Click on a gate button (H, X, Y, Z, or CNOT) to select it</li>
            <li>Click on any grid position to place the selected gate on a qubit</li>
            <li>Click <span className="font-semibold">"Run"</span> to execute your circuit and see quantum measurement results</li>
            <li>Try placing an <span className="font-mono font-semibold">H</span> gate on qubit 0 to see superposition in action!</li>
          </ol>
        </div>
      </div>

      <div className="grid lg:grid-cols-[300px_1fr_280px] gap-8">
        <div>
          <h4 className="font-medium mb-4">Gate Palette</h4>
          <div className="space-y-2">
            {gates.map((gate) => (
              <Button
                key={gate.type}
                variant={selectedGate === gate.type ? "default" : "outline"}
                className="w-full justify-start gap-3"
                onClick={() => setSelectedGate(gate.type)}
                data-testid={`button-gate-${gate.type}`}
              >
                <Badge variant="secondary" className="font-mono text-xs min-w-[50px]">
                  {gate.type}
                </Badge>
                <div className="text-left flex-1">
                  <div className="text-sm font-medium">{gate.name}</div>
                  <div className="text-xs text-muted-foreground">{gate.description}</div>
                </div>
              </Button>
            ))}
          </div>

          <div className="mt-6 flex gap-2">
            <Button 
              className="flex-1 gap-2" 
              onClick={handleRun}
              disabled={circuitGates.length === 0 || isRunning}
              data-testid="button-run-circuit"
            >
              <Play className="w-4 h-4" />
              {isRunning ? "Running..." : "Run"}
            </Button>
            <Button 
              variant="outline" 
              size="icon"
              onClick={handleReset}
              data-testid="button-reset-circuit"
            >
              <RotateCcw className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <div className="bg-muted/30 rounded-md p-6 overflow-x-auto">
          <div className="min-w-[500px]">
            <div className="space-y-8">
              {[0, 1].map((qubit) => (
                <div key={qubit} className="relative">
                  <div className="flex items-center gap-4">
                    <div className="w-12 text-sm font-mono text-muted-foreground">q{qubit}</div>
                    <div className="flex-1 relative h-12 flex items-center">
                      <div className="absolute inset-y-1/2 left-0 right-0 h-0.5 bg-border"></div>
                      <div className="relative flex gap-8">
                        {[0, 1, 2, 3, 4].map((position) => {
                          const gateAtPosition = circuitGates.find(
                            g => g.qubit === qubit && g.position === position
                          );
                          return (
                            <div
                              key={position}
                              className="w-12 h-12 cursor-pointer hover-elevate active-elevate-2 rounded-md border-2 border-dashed border-border/50 bg-background flex items-center justify-center"
                              onClick={() => addGate(qubit, position)}
                              data-testid={`circuit-position-${qubit}-${position}`}
                            >
                              {gateAtPosition && (
                                <span className="font-mono font-semibold text-sm">
                                  {gateAtPosition.type}
                                </span>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div>
          <h4 className="font-medium mb-4">Measurement Results</h4>
          {results.length > 0 ? (
            <div className="space-y-3">
              {results.map((result, idx) => (
                <div key={idx} className="space-y-1" data-testid={`result-${idx}`}>
                  <div className="flex justify-between text-sm">
                    <span className="font-mono">{result.state}</span>
                    <span className="text-muted-foreground">{result.probability.toFixed(1)}%</span>
                  </div>
                  <div className="h-6 bg-muted rounded-sm overflow-hidden">
                    <div 
                      className="h-full bg-primary transition-all duration-500"
                      style={{ width: `${result.probability}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-sm text-muted-foreground text-center py-8">
              Run the circuit to see measurement results
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}
