import type { Express } from "express";
import { createServer, type Server } from "http";
import { executeCircuitSchema } from "@shared/schema";
import { executeCircuit, simulateSuperposition, simulateEntanglement } from "./quantum";

export async function registerRoutes(app: Express): Promise<Server> {
  app.post("/api/quantum/execute", async (req, res) => {
    try {
      const validated = executeCircuitSchema.parse(req.body);
      const result = executeCircuit(validated.gates, validated.shots);
      res.json(result);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.post("/api/quantum/superposition", async (req, res) => {
    try {
      const trials = req.body.trials || 100;
      if (trials < 1 || trials > 10000) {
        return res.status(400).json({ error: "Trials must be between 1 and 10000" });
      }
      const result = simulateSuperposition(trials);
      res.json(result);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.post("/api/quantum/entanglement", async (req, res) => {
    try {
      const result = simulateEntanglement();
      res.json(result);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
