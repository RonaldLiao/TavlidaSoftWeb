import { type User, type InsertUser, type Contact, type InsertContact } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  createContact(contact: InsertContact): Promise<Contact>;
  getAllContacts(): Promise<Contact[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private contacts: Map<string, Contact>;

  constructor() {
    this.users = new Map();
    this.contacts = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async createContact(insertContact: InsertContact): Promise<Contact> {
    const id = randomUUID();
    const contact: Contact = {
      ...insertContact,
      id,
      createdAt: new Date(),
    };
    this.contacts.set(id, contact);
    return contact;
  }

  async getAllContacts(): Promise<Contact[]> {
    return Array.from(this.contacts.values()).sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime(),
    );
  }
}

export class DbStorage implements IStorage {
  private initialized = false;
  private db: any;
  private eq: any;
  private desc: any;
  private users: any;
  private contacts: any;

  private async init() {
    if (this.initialized) return;
    
    const { db } = await import("./db");
    const { eq, desc } = await import("drizzle-orm");
    const { users, contacts } = await import("@shared/schema");
    
    this.db = db;
    this.eq = eq;
    this.desc = desc;
    this.users = users;
    this.contacts = contacts;
    this.initialized = true;
  }

  async getUser(id: string): Promise<User | undefined> {
    await this.init();
    const result = await this.db.select().from(this.users).where(this.eq(this.users.id, id));
    return result[0];
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    await this.init();
    const result = await this.db.select().from(this.users).where(this.eq(this.users.username, username));
    return result[0];
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    await this.init();
    const result = await this.db.insert(this.users).values(insertUser).returning();
    return result[0];
  }

  async createContact(insertContact: InsertContact): Promise<Contact> {
    await this.init();
    const result = await this.db.insert(this.contacts).values(insertContact).returning();
    return result[0];
  }

  async getAllContacts(): Promise<Contact[]> {
    await this.init();
    return await this.db.select().from(this.contacts).orderBy(this.desc(this.contacts.createdAt));
  }
}

export const storage: IStorage = process.env.DATABASE_URL
  ? new DbStorage()
  : new MemStorage();
