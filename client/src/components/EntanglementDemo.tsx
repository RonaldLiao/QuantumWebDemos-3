import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Zap, RotateCcw } from "lucide-react";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import type { EntanglementResult } from "@shared/schema";

export function EntanglementDemo() {
  const [isEntangled, setIsEntangled] = useState(false);
  const [qubit1, setQubit1] = useState<0 | 1 | null>(null);
  const [qubit2, setQubit2] = useState<0 | 1 | null>(null);
  const [measurements, setMeasurements] = useState<{ q1: 0 | 1; q2: 0 | 1 }[]>([]);

  const createEntanglement = () => {
    setIsEntangled(true);
    setQubit1(null);
    setQubit2(null);
    console.log('Bell state created - qubits are now entangled');
  };

  const entanglementMutation = useMutation({
    mutationFn: async () => {
      return apiRequest<EntanglementResult>("/api/quantum/entanglement", {
        method: "POST",
        headers: { "Content-Type": "application/json" }
      });
    },
    onSuccess: (data) => {
      setQubit1(data.measurement1);
      setQubit2(data.measurement2);
      setMeasurements([...measurements, { q1: data.measurement1, q2: data.measurement2 }]);
      console.log(`Entangled measurement: Q1=${data.measurement1}, Q2=${data.measurement2}, Correlated=${data.correlated}`);
    },
    onError: (error) => {
      console.error('Entanglement measurement failed:', error);
    }
  });

  const measureQubit1 = () => {
    if (!isEntangled || qubit1 !== null) return;
    entanglementMutation.mutate();
  };

  const measureQubit2 = () => {
    if (!isEntangled || qubit2 !== null) return;
    entanglementMutation.mutate();
  };

  const reset = () => {
    setIsEntangled(false);
    setQubit1(null);
    setQubit2(null);
    setMeasurements([]);
    console.log('Entanglement demo reset');
  };

  const correlationPercent = measurements.length > 0
    ? (measurements.filter(m => m.q1 === m.q2).length / measurements.length) * 100
    : 0;

  return (
    <Card className="p-8">
      <div className="mb-6">
        <h3 className="text-xl md:text-2xl font-semibold mb-2">Quantum Entanglement Explorer</h3>
        <p className="text-sm text-muted-foreground mb-4">
          Create entangled Bell states and observe the mysterious correlation between measurements
        </p>
        <div className="bg-muted/30 rounded-md p-4 space-y-2">
          <p className="text-sm font-medium">How to use:</p>
          <ol className="text-sm text-muted-foreground space-y-1 list-decimal list-inside">
            <li>Click <span className="font-semibold">"Create Bell State |Φ+⟩"</span> to entangle two qubits</li>
            <li>Both qubits will enter superposition (shown by spinning animation)</li>
            <li>Click <span className="font-semibold">"Measure Qubit A"</span> - it collapses to either |0⟩ or |1⟩</li>
            <li>Watch Qubit B instantly collapse to the <span className="font-semibold">same state</span> (that's entanglement!)</li>
            <li>The correlation tracker shows they match 100% of the time - demonstrating "spooky action at a distance"</li>
          </ol>
        </div>
      </div>

      <div className="flex flex-wrap gap-3 mb-8">
        <Button 
          onClick={createEntanglement}
          disabled={isEntangled}
          data-testid="button-create-entanglement"
        >
          <Zap className="w-4 h-4 mr-2" />
          Create Bell State |Φ+⟩
        </Button>
        <Button 
          variant="outline" 
          onClick={reset}
          data-testid="button-reset-entanglement"
        >
          <RotateCcw className="w-4 h-4 mr-2" />
          Reset
        </Button>
      </div>

      <div className="grid md:grid-cols-2 gap-8 mb-8">
        <div>
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-semibold">Qubit A (Alice)</h4>
            {isEntangled && <Badge variant="secondary">Entangled</Badge>}
          </div>
          
          <div className="bg-muted/30 rounded-md p-8 mb-4 min-h-[200px] flex flex-col items-center justify-center">
            {!isEntangled ? (
              <div className="text-center text-muted-foreground text-sm">
                Create entanglement first
              </div>
            ) : qubit1 === null ? (
              <div className="text-center">
                <div className="text-6xl mb-4 animate-pulse">🌀</div>
                <div className="text-sm text-muted-foreground mb-4">Superposition</div>
                <Button 
                  onClick={measureQubit1}
                  size="sm"
                  data-testid="button-measure-qubit1"
                >
                  Measure Qubit A
                </Button>
              </div>
            ) : (
              <div className="text-center">
                <div className="text-6xl mb-4">{qubit1 === 1 ? "⚛️" : "⚪"}</div>
                <div className="text-sm text-muted-foreground">
                  Measured: <span className="font-mono">|{qubit1}⟩</span>
                </div>
              </div>
            )}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-semibold">Qubit B (Bob)</h4>
            {isEntangled && <Badge variant="secondary">Entangled</Badge>}
          </div>
          
          <div className="bg-muted/30 rounded-md p-8 mb-4 min-h-[200px] flex flex-col items-center justify-center">
            {!isEntangled ? (
              <div className="text-center text-muted-foreground text-sm">
                Create entanglement first
              </div>
            ) : qubit2 === null ? (
              <div className="text-center">
                <div className="text-6xl mb-4 animate-pulse">🌀</div>
                <div className="text-sm text-muted-foreground mb-4">Superposition</div>
                <Button 
                  onClick={measureQubit2}
                  size="sm"
                  data-testid="button-measure-qubit2"
                >
                  Measure Qubit B
                </Button>
              </div>
            ) : (
              <div className="text-center">
                <div className="text-6xl mb-4">{qubit2 === 1 ? "⚛️" : "⚪"}</div>
                <div className="text-sm text-muted-foreground">
                  Measured: <span className="font-mono">|{qubit2}⟩</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {measurements.length > 0 && (
        <div>
          <h4 className="font-semibold mb-4">Correlation Analysis</h4>
          <div className="bg-muted/30 rounded-md p-6 space-y-4" data-testid="correlation-analysis">
            <div className="flex items-center justify-between">
              <span className="text-sm">Total Measurements:</span>
              <Badge variant="secondary">{measurements.length}</Badge>
            </div>
            <div className="space-y-1">
              <div className="flex justify-between text-sm">
                <span>Perfect Correlation</span>
                <span className="text-muted-foreground">{correlationPercent.toFixed(0)}%</span>
              </div>
              <div className="h-6 bg-muted rounded-sm overflow-hidden">
                <div 
                  className="h-full bg-primary transition-all duration-500"
                  style={{ width: `${correlationPercent}%` }}
                ></div>
              </div>
            </div>
            <div className="pt-3 border-t border-border">
              <p className="text-sm text-muted-foreground">
                Entangled qubits show perfect correlation—measuring one instantly determines the other's 
                state, demonstrating "spooky action at a distance."
              </p>
            </div>
          </div>
        </div>
      )}
    </Card>
  );
}
