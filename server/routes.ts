import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { hashPassword, comparePassword, requireAuth, requireAdmin } from "./auth";
import { initializeDatabase } from "./db";
import { 
  insertCustomerSchema, 
  insertCategorySchema, 
  insertProductSchema,
  insertCartItemSchema 
} from "@shared/schema";

import { seedDatabase } from "./seed";

export async function registerRoutes(app: Express): Promise<Server> {
  await initializeDatabase();
  await seedDatabase();

  app.post("/api/auth/register", async (req, res) => {
    try {
      const data = insertCustomerSchema.parse(req.body);
      
      const existing = await storage.getCustomerByEmail(data.email);
      if (existing) {
        return res.status(400).json({ error: "Email already registered" });
      }

      const hashedPassword = await hashPassword(data.password);
      const customer = await storage.createCustomer({
        ...data,
        password: hashedPassword,
      });

      req.session.customerId = customer.id;
      res.json({ id: customer.id, email: customer.email, name: customer.name, isAdmin: customer.isAdmin });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.post("/api/auth/login", async (req, res) => {
    try {
      const { email, password } = req.body;
      
      const customer = await storage.getCustomerByEmail(email);
      if (!customer) {
        return res.status(401).json({ error: "Invalid credentials" });
      }

      const valid = await comparePassword(password, customer.password);
      if (!valid) {
        return res.status(401).json({ error: "Invalid credentials" });
      }

      req.session.customerId = customer.id;
      res.json({ id: customer.id, email: customer.email, name: customer.name, isAdmin: customer.isAdmin });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.post("/api/auth/logout", (req, res) => {
    req.session.destroy(() => {
      res.json({ success: true });
    });
  });

  app.get("/api/auth/me", requireAuth, async (req, res) => {
    const customer = await storage.getCustomer(req.session.customerId!);
    if (!customer) {
      return res.status(404).json({ error: "Customer not found" });
    }
    res.json({ id: customer.id, email: customer.email, name: customer.name, isAdmin: customer.isAdmin });
  });

  app.get("/api/categories", async (req, res) => {
    const categories = await storage.getAllCategories();
    res.json(categories);
  });

  app.post("/api/categories", requireAdmin, async (req, res) => {
    try {
      const data = insertCategorySchema.parse(req.body);
      const category = await storage.createCategory(data);
      res.json(category);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.patch("/api/categories/:id", requireAdmin, async (req, res) => {
    try {
      const { id } = req.params;
      const updates = req.body;
      const category = await storage.updateCategory(id, updates);
      if (!category) {
        return res.status(404).json({ error: "Category not found" });
      }
      res.json(category);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.get("/api/products", async (req, res) => {
    const { categoryId } = req.query;
    
    if (categoryId && typeof categoryId === 'string') {
      const products = await storage.getProductsByCategory(categoryId);
      return res.json(products);
    }
    
    const products = await storage.getAllProducts();
    res.json(products);
  });

  app.get("/api/products/:id", async (req, res) => {
    const product = await storage.getProduct(req.params.id);
    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }
    res.json(product);
  });

  app.post("/api/products", requireAdmin, async (req, res) => {
    try {
      const data = insertProductSchema.parse(req.body);
      const product = await storage.createProduct(data);
      res.json(product);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.patch("/api/products/:id", requireAdmin, async (req, res) => {
    try {
      const product = await storage.updateProduct(req.params.id, req.body);
      if (!product) {
        return res.status(404).json({ error: "Product not found" });
      }
      res.json(product);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.delete("/api/products/:id", requireAdmin, async (req, res) => {
    try {
      await storage.deleteProduct(req.params.id);
      res.json({ success: true });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.get("/api/cart", requireAuth, async (req, res) => {
    const items = await storage.getCartItems(req.session.customerId!);
    res.json(items);
  });

  app.post("/api/cart", requireAuth, async (req, res) => {
    try {
      const data = insertCartItemSchema.parse({
        ...req.body,
        customerId: req.session.customerId!,
      });
      const item = await storage.addToCart(data);
      res.json(item);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.patch("/api/cart/:id", requireAuth, async (req, res) => {
    try {
      await storage.updateCartItem(req.params.id, req.body.quantity);
      res.json({ success: true });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.delete("/api/cart/:id", requireAuth, async (req, res) => {
    try {
      await storage.removeFromCart(req.params.id);
      res.json({ success: true });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.post("/api/orders", requireAuth, async (req, res) => {
    try {
      const cartItems = await storage.getCartItems(req.session.customerId!);
      if (cartItems.length === 0) {
        return res.status(400).json({ error: "Cart is empty" });
      }

      let totalAmount = 0;
      for (const item of cartItems) {
        const product = await storage.getProduct(item.productId);
        if (!product) continue;
        
        if (product.stock < item.quantity) {
          return res.status(400).json({ 
            error: `Insufficient stock for ${product.name}. Available: ${product.stock}, Requested: ${item.quantity}` 
          });
        }
        totalAmount += parseFloat(product.price) * item.quantity;
      }

      const order = await storage.createOrder({
        customerId: req.session.customerId!,
        totalAmount: totalAmount.toString(),
        status: "pending",
      });

      for (const item of cartItems) {
        const product = await storage.getProduct(item.productId);
        if (!product) continue;

        await storage.createOrderItem({
          orderId: order.id,
          productId: item.productId,
          quantity: item.quantity,
          price: product.price,
        });

        await storage.updateProductStock(item.productId, product.stock - item.quantity);
      }

      await storage.createPayment({
        orderId: order.id,
        amount: totalAmount.toString(),
        paymentMethod: req.body.paymentMethod || "card",
        status: "completed",
      });

      await storage.clearCart(req.session.customerId!);

      res.json(order);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.get("/api/orders", requireAuth, async (req, res) => {
    const orders = await storage.getCustomerOrders(req.session.customerId!);
    res.json(orders);
  });

  // Admin can update order status (e.g., confirm an order)
  app.patch("/api/admin/orders/:id/status", requireAdmin, async (req, res) => {
    try {
      const { status } = req.body as { status?: string };
      if (!status) {
        return res.status(400).json({ error: "status is required" });
      }
      const updated = await storage.updateOrderStatus(req.params.id, status);
      if (!updated) return res.status(404).json({ error: "Order not found" });
      res.json(updated);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.get("/api/orders/:id", requireAuth, async (req, res) => {
    const order = await storage.getOrder(req.params.id);
    if (!order) {
      return res.status(404).json({ error: "Order not found" });
    }

    if (order.customerId !== req.session.customerId) {
      const customer = await storage.getCustomer(req.session.customerId!);
      if (!customer?.isAdmin) {
        return res.status(403).json({ error: "Access denied" });
      }
    }

    const items = await storage.getOrderItems(order.id);
    const payment = await storage.getPayment(order.id);
    
    res.json({ ...order, items, payment });
  });

  app.get("/api/admin/orders", requireAdmin, async (req, res) => {
    const orders = await storage.getAllOrders();
    res.json(orders);
  });

  app.delete("/api/admin/orders/:id", requireAdmin, async (req, res) => {
    try {
      await storage.deleteOrder(req.params.id);
      res.json({ success: true });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
