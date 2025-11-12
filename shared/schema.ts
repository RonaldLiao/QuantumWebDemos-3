import { z } from "zod";

export const quantumGateSchema = z.object({
  type: z.enum(["H", "X", "Y", "Z", "CNOT"]),
  qubit: z.number().int().min(0).max(1),
  position: z.number().int().min(0),
  target: z.number().int().min(0).max(1).optional(),
});

export const executeCircuitSchema = z.object({
  gates: z.array(quantumGateSchema),
  shots: z.number().int().min(1).max(10000).default(1000),
});

export type QuantumGate = z.infer<typeof quantumGateSchema>;
export type ExecuteCircuitRequest = z.infer<typeof executeCircuitSchema>;

export interface CircuitResult {
  counts: Record<string, number>;
  statevector?: number[][];
}

export interface SuperpositionResult {
  measurements: number[];
  statistics: {
    zeros: number;
    ones: number;
  };
}

export interface EntanglementResult {
  measurement1: 0 | 1;
  measurement2: 0 | 1;
  correlated: boolean;
}
