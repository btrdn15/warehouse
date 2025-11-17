import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertProductSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // GET all products
  app.get("/api/products", async (_req, res) => {
    try {
      const products = await storage.getAllProducts();
      res.json(products);
    } catch (error) {
      res.status(500).json({ error: "Бүтээгдэхүүн татахад алдаа гарлаа" });
    }
  });

  // GET single product
  app.get("/api/products/:id", async (req, res) => {
    try {
      const product = await storage.getProduct(req.params.id);
      if (!product) {
        return res.status(404).json({ error: "Бүтээгдэхүүн олдсонгүй" });
      }
      res.json(product);
    } catch (error) {
      res.status(500).json({ error: "Алдаа гарлаа" });
    }
  });

  // POST create product
  app.post("/api/products", async (req, res) => {
    try {
      const validated = insertProductSchema.parse(req.body);
      const product = await storage.createProduct(validated);
      res.status(201).json(product);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors[0].message });
      }
      res.status(500).json({ error: "Бүтээгдэхүүн үүсгэхэд алдаа гарлаа" });
    }
  });

  // PATCH update product
  app.patch("/api/products/:id", async (req, res) => {
    try {
      const updateSchema = z.object({
        name: z.string().min(1).optional(),
        price: z.number().min(0).optional(),
        initialQuantity: z.number().min(1).optional(),
      });

      const validated = updateSchema.parse(req.body);
      const product = await storage.updateProduct(req.params.id, validated);

      if (!product) {
        return res.status(404).json({ error: "Бүтээгдэхүүн олдсонгүй" });
      }

      res.json(product);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors[0].message });
      }
      if (error instanceof Error) {
        return res.status(400).json({ error: error.message });
      }
      res.status(500).json({ error: "Шинэчлэхэд алдаа гарлаа" });
    }
  });

  // DELETE product
  app.delete("/api/products/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteProduct(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: "Бүтээгдэхүүн олдсонгүй" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Устгахад алдаа гарлаа" });
    }
  });

  // POST complete sale (subtract quantity)
  app.post("/api/products/:id/complete", async (req, res) => {
    try {
      const schema = z.object({
        quantity: z.number().min(1, "Тоо ширхэг 1-ээс их байх ёстой"),
      });

      const { quantity } = schema.parse(req.body);
      const product = await storage.subtractQuantity(req.params.id, quantity);

      if (!product) {
        return res.status(404).json({ error: "Бүтээгдэхүүн олдсонгүй" });
      }

      res.json(product);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors[0].message });
      }
      if (error instanceof Error) {
        return res.status(400).json({ error: error.message });
      }
      res.status(500).json({ error: "Боловсруулахад алдаа гарлаа" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
