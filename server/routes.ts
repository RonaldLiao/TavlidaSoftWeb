import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertContactSchema } from "@shared/schema";
import { sendContactNotification } from "./email";
import { validateAdminCredentials, requireAuth } from "./auth";

export async function registerRoutes(app: Express): Promise<Server> {
  app.post("/api/admin/login", async (req, res) => {
    try {
      const { username, password } = req.body;
      
      if (!username || !password) {
        return res.status(400).json({ 
          success: false, 
          error: "Username and password required" 
        });
      }

      const isValid = await validateAdminCredentials(username, password);
      
      if (!isValid) {
        return res.status(401).json({ 
          success: false, 
          error: "Invalid credentials" 
        });
      }

      req.session.isAdmin = true;
      req.session.userId = "admin";
      
      res.json({ success: true, message: "Login successful" });
    } catch (error: any) {
      console.error("Login error:", error);
      res.status(500).json({ 
        success: false, 
        error: "Login failed" 
      });
    }
  });

  app.post("/api/admin/logout", (req, res) => {
    req.session.destroy((err: any) => {
      if (err) {
        return res.status(500).json({ 
          success: false, 
          error: "Logout failed" 
        });
      }
      res.json({ success: true, message: "Logout successful" });
    });
  });

  app.get("/api/admin/session", (req, res) => {
    res.json({ 
      success: true, 
      isAuthenticated: !!req.session?.isAdmin 
    });
  });

  app.post("/api/contact", async (req, res) => {
    try {
      const validatedData = insertContactSchema.parse(req.body);
      const contact = await storage.createContact(validatedData);
      
      sendContactNotification({
        name: validatedData.name,
        email: validatedData.email,
        company: validatedData.company || undefined,
        message: validatedData.message,
      }).catch(error => {
        console.error("Email notification failed:", error);
      });
      
      res.json({ success: true, contact });
    } catch (error: any) {
      console.error("Contact submission error:", error);
      res.status(400).json({ 
        success: false, 
        error: error.message || "Failed to submit contact form" 
      });
    }
  });

  app.get("/api/contacts", requireAuth, async (req, res) => {
    try {
      const contacts = await storage.getAllContacts();
      res.json({ success: true, contacts });
    } catch (error: any) {
      console.error("Failed to fetch contacts:", error);
      res.status(500).json({ 
        success: false, 
        error: "Failed to fetch contacts" 
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
