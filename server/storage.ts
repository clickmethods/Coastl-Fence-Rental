import { db } from "./db";
import { quoteRequests, type InsertQuoteRequest, type QuoteRequest } from "@shared/schema";

export interface IStorage {
  createQuoteRequest(request: InsertQuoteRequest): Promise<QuoteRequest>;
}

export class DatabaseStorage implements IStorage {
  async createQuoteRequest(request: InsertQuoteRequest): Promise<QuoteRequest> {
    if (!db) throw new Error("Database not initialized");
    const [quote] = await db.insert(quoteRequests).values(request).returning();
    return quote;
  }
}

export class MemStorage implements IStorage {
  private quoteRequests: Map<number, QuoteRequest>;
  private currentId: number;

  constructor() {
    this.quoteRequests = new Map();
    this.currentId = 1;
  }

  async createQuoteRequest(request: InsertQuoteRequest): Promise<QuoteRequest> {
    const id = this.currentId++;
    const quote: QuoteRequest = {
      ...request,
      id,
      createdAt: new Date(),
      company: request.company ?? null,
      message: request.message ?? null
    };
    this.quoteRequests.set(id, quote);
    return quote;
  }
}

export const storage = process.env.DATABASE_URL ? new DatabaseStorage() : new MemStorage();
