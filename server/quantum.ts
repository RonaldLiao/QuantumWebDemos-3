import type { QuantumGate, CircuitResult, SuperpositionResult, EntanglementResult } from "@shared/schema";

type Complex = [number, number];

class QuantumSimulator {
  private numQubits: number;
  private statevector: Complex[];

  constructor(numQubits: number = 2) {
    this.numQubits = numQubits;
    this.statevector = this.initializeState();
  }

  private initializeState(): Complex[] {
    const size = Math.pow(2, this.numQubits);
    const state: Complex[] = new Array(size).fill(null).map(() => [0, 0] as Complex);
    state[0] = [1, 0];
    return state;
  }

  private complexMultiply(a: Complex, b: Complex): Complex {
    return [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
  }

  private complexAdd(a: Complex, b: Complex): Complex {
    return [a[0] + b[0], a[1] + b[1]];
  }

  private magnitude(c: Complex): number {
    return Math.sqrt(c[0] * c[0] + c[1] * c[1]);
  }

  private applyGate(gate: number[][], qubit: number) {
    const newState: Complex[] = new Array(this.statevector.length).fill(null).map(() => [0, 0] as Complex);
    const size = Math.pow(2, this.numQubits);

    for (let i = 0; i < size; i++) {
      const bitMask = 1 << qubit;
      const bit = (i & bitMask) >> qubit;
      
      for (let j = 0; j < 2; j++) {
        const targetBit = j;
        const targetIndex = (i & ~bitMask) | (targetBit << qubit);
        const gateElement: Complex = [gate[j][bit * 2], gate[j][bit * 2 + 1]];
        const product = this.complexMultiply(gateElement, this.statevector[i]);
        newState[targetIndex] = this.complexAdd(newState[targetIndex], product);
      }
    }

    this.statevector = newState;
  }

  applyHadamard(qubit: number) {
    const sqrt2 = Math.sqrt(2);
    const H = [
      [1/sqrt2, 0, 1/sqrt2, 0],
      [1/sqrt2, 0, -1/sqrt2, 0]
    ];
    this.applyGate(H, qubit);
  }

  applyPauliX(qubit: number) {
    const X = [
      [0, 0, 1, 0],
      [1, 0, 0, 0]
    ];
    this.applyGate(X, qubit);
  }

  applyPauliY(qubit: number) {
    const Y = [
      [0, 0, 0, -1],
      [0, 1, 0, 0]
    ];
    this.applyGate(Y, qubit);
  }

  applyPauliZ(qubit: number) {
    const Z = [
      [1, 0, 0, 0],
      [0, 0, -1, 0]
    ];
    this.applyGate(Z, qubit);
  }

  applyCNOT(control: number, target: number) {
    const newState: Complex[] = new Array(this.statevector.length).fill(null).map(() => [0, 0] as Complex);
    const size = Math.pow(2, this.numQubits);

    for (let i = 0; i < size; i++) {
      const controlBit = (i >> control) & 1;
      if (controlBit === 1) {
        const flippedIndex = i ^ (1 << target);
        newState[flippedIndex] = this.statevector[i];
      } else {
        newState[i] = this.statevector[i];
      }
    }

    this.statevector = newState;
  }

  measure(shots: number = 1000): Record<string, number> {
    const probabilities = this.statevector.map(c => Math.pow(this.magnitude(c), 2));
    const counts: Record<string, number> = {};

    for (let shot = 0; shot < shots; shot++) {
      const rand = Math.random();
      let cumulative = 0;
      
      for (let i = 0; i < probabilities.length; i++) {
        cumulative += probabilities[i];
        if (rand < cumulative) {
          const binary = i.toString(2).padStart(this.numQubits, '0');
          counts[binary] = (counts[binary] || 0) + 1;
          break;
        }
      }
    }

    return counts;
  }

  getStatevector(): Complex[] {
    return [...this.statevector];
  }
}

export function executeCircuit(gates: QuantumGate[], shots: number = 1000): CircuitResult {
  const sim = new QuantumSimulator(2);

  gates.sort((a, b) => a.position - b.position);

  for (const gate of gates) {
    switch (gate.type) {
      case "H":
        sim.applyHadamard(gate.qubit);
        break;
      case "X":
        sim.applyPauliX(gate.qubit);
        break;
      case "Y":
        sim.applyPauliY(gate.qubit);
        break;
      case "Z":
        sim.applyPauliZ(gate.qubit);
        break;
      case "CNOT":
        if (gate.target !== undefined) {
          sim.applyCNOT(gate.qubit, gate.target);
        }
        break;
    }
  }

  const counts = sim.measure(shots);
  const statevector = sim.getStatevector();

  return {
    counts,
    statevector: statevector.map(c => [c[0], c[1]]),
  };
}

export function simulateSuperposition(trials: number): SuperpositionResult {
  const measurements: number[] = [];
  
  for (let i = 0; i < trials; i++) {
    const sim = new QuantumSimulator(1);
    sim.applyHadamard(0);
    const result = sim.measure(1);
    const measurement = Object.keys(result)[0] === "1" ? 1 : 0;
    measurements.push(measurement);
  }

  const ones = measurements.filter(m => m === 1).length;
  const zeros = measurements.length - ones;

  return {
    measurements,
    statistics: { zeros, ones },
  };
}

export function simulateEntanglement(): EntanglementResult {
  const sim = new QuantumSimulator(2);
  
  sim.applyHadamard(0);
  sim.applyCNOT(0, 1);
  
  const result = sim.measure(1);
  const state = Object.keys(result)[0];
  
  const measurement1 = parseInt(state[0]) as 0 | 1;
  const measurement2 = parseInt(state[1]) as 0 | 1;
  const correlated = measurement1 === measurement2;

  return {
    measurement1,
    measurement2,
    correlated,
  };
}
