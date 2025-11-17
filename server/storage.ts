import { type Product, type InsertProduct } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Product operations
  getAllProducts(): Promise<Product[]>;
  getProduct(id: string): Promise<Product | undefined>;
  createProduct(product: InsertProduct): Promise<Product>;
  updateProduct(id: string, updates: Partial<InsertProduct>): Promise<Product | undefined>;
  deleteProduct(id: string): Promise<boolean>;
  subtractQuantity(id: string, quantity: number): Promise<Product | undefined>;
}

export class MemStorage implements IStorage {
  private products: Map<string, Product>;
  private productOrder: string[]; // Track insertion order

  constructor() {
    this.products = new Map();
    this.productOrder = [];
  }

  async getAllProducts(): Promise<Product[]> {
    // Return products in insertion order
    return this.productOrder
      .map((id) => this.products.get(id))
      .filter((p): p is Product => p !== undefined);
  }

  async getProduct(id: string): Promise<Product | undefined> {
    return this.products.get(id);
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const id = randomUUID();
    const product: Product = {
      ...insertProduct,
      id,
      currentQuantity: insertProduct.initialQuantity,
    };
    this.products.set(id, product);
    this.productOrder.push(id);
    return product;
  }

  async updateProduct(
    id: string,
    updates: Partial<InsertProduct>
  ): Promise<Product | undefined> {
    const existing = this.products.get(id);
    if (!existing) return undefined;

    // If initialQuantity is being updated, validate it
    if (updates.initialQuantity !== undefined) {
      const difference = updates.initialQuantity - existing.initialQuantity;
      const newCurrentQuantity = existing.currentQuantity + difference;
      
      // Prevent setting initialQuantity below what has already been sold
      if (newCurrentQuantity < 0) {
        throw new Error("Эхний тоо хэмжээ зарагдсан тооноос бага байж болохгүй");
      }
    }

    const updated: Product = {
      ...existing,
      ...updates,
      // If initialQuantity is updated, adjust currentQuantity by the difference
      currentQuantity: updates.initialQuantity !== undefined
        ? existing.currentQuantity + (updates.initialQuantity - existing.initialQuantity)
        : existing.currentQuantity,
    };

    this.products.set(id, updated);
    return updated;
  }

  async deleteProduct(id: string): Promise<boolean> {
    const deleted = this.products.delete(id);
    if (deleted) {
      this.productOrder = this.productOrder.filter((pid) => pid !== id);
    }
    return deleted;
  }

  async subtractQuantity(id: string, quantity: number): Promise<Product | undefined> {
    const product = this.products.get(id);
    if (!product) return undefined;

    if (product.currentQuantity < quantity) {
      throw new Error("Агуулахад хүрэлцэхгүй байна");
    }

    const updated: Product = {
      ...product,
      currentQuantity: product.currentQuantity - quantity,
    };

    this.products.set(id, updated);
    return updated;
  }
}

export const storage = new MemStorage();
