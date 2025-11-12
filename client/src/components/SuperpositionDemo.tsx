import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Play, RotateCcw } from "lucide-react";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import type { SuperpositionResult } from "@shared/schema";

export function SuperpositionDemo() {
  const [classicalResults, setClassicalResults] = useState<number[]>([]);
  const [quantumResults, setQuantumResults] = useState<number[]>([]);
  const [isRunning, setIsRunning] = useState(false);

  const quantumSimulationMutation = useMutation({
    mutationFn: async (trials: number) => {
      return apiRequest<SuperpositionResult>("/api/quantum/superposition", {
        method: "POST",
        body: JSON.stringify({ trials }),
        headers: { "Content-Type": "application/json" }
      });
    },
    onSuccess: (data, trials) => {
      const classical: number[] = [];
      for (let i = 0; i < trials; i++) {
        classical.push(Math.random() > 0.5 ? 1 : 0);
      }
      setClassicalResults(classical);
      setQuantumResults(data.measurements);
      setIsRunning(false);
    },
    onError: (error) => {
      console.error('Quantum simulation failed:', error);
      setIsRunning(false);
    }
  });

  const runSimulation = (trials: number) => {
    setIsRunning(true);
    quantumSimulationMutation.mutate(trials);
  };

  const reset = () => {
    setClassicalResults([]);
    setQuantumResults([]);
    console.log('Simulation reset');
  };

  const calculateStats = (results: number[]) => {
    if (results.length === 0) return { heads: 0, tails: 0, headsPercent: 0, tailsPercent: 0 };
    const heads = results.filter(r => r === 1).length;
    const tails = results.filter(r => r === 0).length;
    return {
      heads,
      tails,
      headsPercent: (heads / results.length) * 100,
      tailsPercent: (tails / results.length) * 100
    };
  };

  const classicalStats = calculateStats(classicalResults);
  const quantumStats = calculateStats(quantumResults);

  return (
    <Card className="p-8">
      <div className="mb-6">
        <h3 className="text-xl md:text-2xl font-semibold mb-2">Superposition: Quantum vs Classical</h3>
        <p className="text-sm text-muted-foreground mb-4">
          Compare classical random coin flips with quantum superposition-based randomness
        </p>
        <div className="bg-muted/30 rounded-md p-4 space-y-2">
          <p className="text-sm font-medium">How to use:</p>
          <ol className="text-sm text-muted-foreground space-y-1 list-decimal list-inside">
            <li>Click <span className="font-semibold">"10 Trials"</span>, <span className="font-semibold">"50 Trials"</span>, or <span className="font-semibold">"100 Trials"</span> to run the experiment</li>
            <li>The left side shows normal coin flips (classical randomness)</li>
            <li>The right side shows quantum measurements using Hadamard gates (quantum superposition)</li>
            <li>Both will be close to 50/50, but quantum uses true superposition collapsing upon measurement</li>
          </ol>
        </div>
      </div>

      <div className="flex flex-wrap gap-3 mb-8">
        <Button 
          onClick={() => runSimulation(10)}
          disabled={isRunning}
          data-testid="button-trials-10"
        >
          <Play className="w-4 h-4 mr-2" />
          10 Trials
        </Button>
        <Button 
          onClick={() => runSimulation(50)}
          disabled={isRunning}
          data-testid="button-trials-50"
        >
          <Play className="w-4 h-4 mr-2" />
          50 Trials
        </Button>
        <Button 
          onClick={() => runSimulation(100)}
          disabled={isRunning}
          data-testid="button-trials-100"
        >
          <Play className="w-4 h-4 mr-2" />
          100 Trials
        </Button>
        <Button 
          variant="outline" 
          onClick={reset}
          data-testid="button-reset-simulation"
        >
          <RotateCcw className="w-4 h-4 mr-2" />
          Reset
        </Button>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <h4 className="font-semibold">Classical Coin Flip</h4>
            <Badge variant="secondary">Deterministic</Badge>
          </div>
          
          <div className="bg-muted/30 rounded-md p-6 mb-4 min-h-[200px] flex items-center justify-center">
            {classicalResults.length > 0 ? (
              <div className="text-center">
                <div className="text-6xl mb-4">
                  {classicalResults[classicalResults.length - 1] === 1 ? "🪙" : "⚪"}
                </div>
                <div className="text-sm text-muted-foreground">
                  Last result: {classicalResults[classicalResults.length - 1] === 1 ? "Heads" : "Tails"}
                </div>
              </div>
            ) : (
              <div className="text-center text-muted-foreground text-sm">
                Run trials to see results
              </div>
            )}
          </div>

          {classicalResults.length > 0 && (
            <div className="space-y-3" data-testid="classical-results">
              <div className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span>Heads (1)</span>
                  <span className="text-muted-foreground">{classicalStats.headsPercent.toFixed(1)}%</span>
                </div>
                <div className="h-6 bg-muted rounded-sm overflow-hidden">
                  <div 
                    className="h-full bg-chart-1 transition-all duration-500"
                    style={{ width: `${classicalStats.headsPercent}%` }}
                  ></div>
                </div>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span>Tails (0)</span>
                  <span className="text-muted-foreground">{classicalStats.tailsPercent.toFixed(1)}%</span>
                </div>
                <div className="h-6 bg-muted rounded-sm overflow-hidden">
                  <div 
                    className="h-full bg-chart-2 transition-all duration-500"
                    style={{ width: `${classicalStats.tailsPercent}%` }}
                  ></div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div>
          <div className="flex items-center gap-2 mb-4">
            <h4 className="font-semibold">Quantum Superposition</h4>
            <Badge variant="secondary">Probabilistic</Badge>
          </div>
          
          <div className="bg-muted/30 rounded-md p-6 mb-4 min-h-[200px] flex items-center justify-center">
            {quantumResults.length > 0 ? (
              <div className="text-center">
                <div className="text-6xl mb-4">
                  {quantumResults[quantumResults.length - 1] === 1 ? "⚛️" : "🌀"}
                </div>
                <div className="text-sm text-muted-foreground">
                  Measured: {quantumResults[quantumResults.length - 1] === 1 ? "|1⟩" : "|0⟩"}
                </div>
              </div>
            ) : (
              <div className="text-center text-muted-foreground text-sm">
                Run trials to see results
              </div>
            )}
          </div>

          {quantumResults.length > 0 && (
            <div className="space-y-3" data-testid="quantum-results">
              <div className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span>|1⟩ State</span>
                  <span className="text-muted-foreground">{quantumStats.headsPercent.toFixed(1)}%</span>
                </div>
                <div className="h-6 bg-muted rounded-sm overflow-hidden">
                  <div 
                    className="h-full bg-primary transition-all duration-500"
                    style={{ width: `${quantumStats.headsPercent}%` }}
                  ></div>
                </div>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span>|0⟩ State</span>
                  <span className="text-muted-foreground">{quantumStats.tailsPercent.toFixed(1)}%</span>
                </div>
                <div className="h-6 bg-muted rounded-sm overflow-hidden">
                  <div 
                    className="h-full bg-primary/60 transition-all duration-500"
                    style={{ width: `${quantumStats.tailsPercent}%` }}
                  ></div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {(classicalResults.length > 0 || quantumResults.length > 0) && (
        <div className="mt-6 p-4 bg-muted/30 rounded-md">
          <p className="text-sm text-muted-foreground">
            Both approaches produce similar random distributions, but quantum randomness is fundamentally 
            different—it emerges from superposition states collapsing upon measurement, not from 
            deterministic algorithms.
          </p>
        </div>
      )}
    </Card>
  );
}
