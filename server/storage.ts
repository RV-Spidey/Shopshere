import { db } from "./db";
import { eq, and } from "drizzle-orm";
import * as schema from "@shared/schema";
import type { 
  Customer, InsertCustomer,
  Category, InsertCategory,
  Product, InsertProduct,
  CartItem, InsertCartItem,
  Order, InsertOrder,
  OrderItem, InsertOrderItem,
  Payment, InsertPayment
} from "@shared/schema";

export interface IStorage {
  getCustomer(id: string): Promise<Customer | undefined>;
  getCustomerByEmail(email: string): Promise<Customer | undefined>;
  createCustomer(customer: InsertCustomer): Promise<Customer>;
  
  getAllCategories(): Promise<Category[]>;
  getCategory(id: string): Promise<Category | undefined>;
  createCategory(category: InsertCategory): Promise<Category>;
  updateCategory(id: string, updates: Partial<InsertCategory>): Promise<Category | undefined>;
  updateProduct(id: string, updates: Partial<InsertProduct>): Promise<Product | undefined>;
  
  getAllProducts(): Promise<Product[]>;
  getProduct(id: string): Promise<Product | undefined>;
  getProductsByCategory(categoryId: string): Promise<Product[]>;
  createProduct(product: InsertProduct): Promise<Product>;
  updateProductStock(id: string, stock: number): Promise<void>;
  updateProduct(id: string, updates: Partial<InsertProduct>): Promise<Product | undefined>;
  deleteProduct(id: string): Promise<void>;
  
  getCartItems(customerId: string): Promise<(CartItem & { product: Product })[]>;
  addToCart(item: InsertCartItem): Promise<CartItem>;
  updateCartItem(id: string, quantity: number): Promise<void>;
  removeFromCart(id: string): Promise<void>;
  clearCart(customerId: string): Promise<void>;
  
  createOrder(order: InsertOrder): Promise<Order>;
  getOrder(id: string): Promise<Order | undefined>;
  getCustomerOrders(customerId: string): Promise<Order[]>;
  getAllOrders(): Promise<(Order & { customer: Customer })[]>;
  updateOrderStatus(id: string, status: string): Promise<Order | undefined>;
  deleteOrder(id: string): Promise<void>;
  deletePaymentByOrder(orderId: string): Promise<void>;
  
  createOrderItem(item: InsertOrderItem): Promise<OrderItem>;
  getOrderItems(orderId: string): Promise<(OrderItem & { product: Product })[]>;
  
  createPayment(payment: InsertPayment): Promise<Payment>;
  getPayment(orderId: string): Promise<Payment | undefined>;
}

export class PostgresStorage implements IStorage {
  async getCustomer(id: string): Promise<Customer | undefined> {
    const result = await db.select().from(schema.customers).where(eq(schema.customers.id, id));
    return result[0];
  }

  async getCustomerByEmail(email: string): Promise<Customer | undefined> {
    const result = await db.select().from(schema.customers).where(eq(schema.customers.email, email));
    return result[0];
  }

  async createCustomer(customer: InsertCustomer): Promise<Customer> {
    const result = await db.insert(schema.customers).values(customer).returning();
    return result[0];
  }

  async getAllCategories(): Promise<Category[]> {
    return await db.select().from(schema.categories);
  }

  async getCategory(id: string): Promise<Category | undefined> {
    const result = await db.select().from(schema.categories).where(eq(schema.categories.id, id));
    return result[0];
  }

  async createCategory(category: InsertCategory): Promise<Category> {
    const result = await db.insert(schema.categories).values(category).returning();
    return result[0];
  }

  async updateCategory(id: string, updates: Partial<InsertCategory>): Promise<Category | undefined> {
    const result = await db.update(schema.categories)
      .set(updates)
      .where(eq(schema.categories.id, id))
      .returning();
    return result[0];
  }

  async updateProduct(id: string, updates: Partial<InsertProduct>): Promise<Product | undefined> {
    const result = await db.update(schema.products)
      .set(updates)
      .where(eq(schema.products.id, id))
      .returning();
    return result[0];
  }

  async getAllProducts(): Promise<Product[]> {
    return await db.select().from(schema.products);
  }

  async getProduct(id: string): Promise<Product | undefined> {
    const result = await db.select().from(schema.products).where(eq(schema.products.id, id));
    return result[0];
  }

  async getProductsByCategory(categoryId: string): Promise<Product[]> {
    return await db.select().from(schema.products).where(eq(schema.products.categoryId, categoryId));
  }

  async createProduct(product: InsertProduct): Promise<Product> {
    const result = await db.insert(schema.products).values(product).returning();
    return result[0];
  }

  async updateProductStock(id: string, stock: number): Promise<void> {
    await db.update(schema.products).set({ stock }).where(eq(schema.products.id, id));
  }

  async deleteProduct(id: string): Promise<void> {
    await db.delete(schema.products).where(eq(schema.products.id, id));
  }

  async getCartItems(customerId: string): Promise<(CartItem & { product: Product })[]> {
    const result = await db
      .select()
      .from(schema.cartItems)
      .leftJoin(schema.products, eq(schema.cartItems.productId, schema.products.id))
      .where(eq(schema.cartItems.customerId, customerId));
    
    return result.map(row => ({
      ...row.cart_items,
      product: row.products!
    }));
  }

  async addToCart(item: InsertCartItem): Promise<CartItem> {
    const existing = await db
      .select()
      .from(schema.cartItems)
      .where(and(
        eq(schema.cartItems.customerId, item.customerId),
        eq(schema.cartItems.productId, item.productId)
      ));

    if (existing.length > 0) {
      const updated = await db
        .update(schema.cartItems)
        .set({ quantity: existing[0].quantity + (item.quantity || 1) })
        .where(eq(schema.cartItems.id, existing[0].id))
        .returning();
      return updated[0];
    }

    const result = await db.insert(schema.cartItems).values(item).returning();
    return result[0];
  }

  async updateCartItem(id: string, quantity: number): Promise<void> {
    await db.update(schema.cartItems).set({ quantity }).where(eq(schema.cartItems.id, id));
  }

  async removeFromCart(id: string): Promise<void> {
    await db.delete(schema.cartItems).where(eq(schema.cartItems.id, id));
  }

  async clearCart(customerId: string): Promise<void> {
    await db.delete(schema.cartItems).where(eq(schema.cartItems.customerId, customerId));
  }

  async createOrder(order: InsertOrder): Promise<Order> {
    const result = await db.insert(schema.orders).values(order).returning();
    return result[0];
  }

  async getOrder(id: string): Promise<Order | undefined> {
    const result = await db.select().from(schema.orders).where(eq(schema.orders.id, id));
    return result[0];
  }

  async getCustomerOrders(customerId: string): Promise<Order[]> {
    return await db.select().from(schema.orders).where(eq(schema.orders.customerId, customerId));
  }

  async getAllOrders(): Promise<(Order & { customer: Customer })[]> {
    const result = await db
      .select()
      .from(schema.orders)
      .leftJoin(schema.customers, eq(schema.orders.customerId, schema.customers.id));
    
    return result.map(row => ({
      ...row.orders,
      customer: row.customers!
    }));
  }

  async updateOrderStatus(id: string, status: string): Promise<Order | undefined> {
    const result = await db.update(schema.orders)
      .set({ status })
      .where(eq(schema.orders.id, id))
      .returning();
    return result[0];
  }

  async createOrderItem(item: InsertOrderItem): Promise<OrderItem> {
    const result = await db.insert(schema.orderItems).values(item).returning();
    return result[0];
  }

  async getOrderItems(orderId: string): Promise<(OrderItem & { product: Product })[]> {
    const result = await db
      .select()
      .from(schema.orderItems)
      .leftJoin(schema.products, eq(schema.orderItems.productId, schema.products.id))
      .where(eq(schema.orderItems.orderId, orderId));
    
    return result.map(row => ({
      ...row.order_items,
      product: row.products!
    }));
  }

  async createPayment(payment: InsertPayment): Promise<Payment> {
    const result = await db.insert(schema.payments).values(payment).returning();
    return result[0];
  }

  async getPayment(orderId: string): Promise<Payment | undefined> {
    const result = await db.select().from(schema.payments).where(eq(schema.payments.orderId, orderId));
    return result[0];
  }

  async deletePaymentByOrder(orderId: string): Promise<void> {
    await db.delete(schema.payments).where(eq(schema.payments.orderId, orderId));
  }

  async deleteOrder(id: string): Promise<void> {
    // remove payment first to satisfy FK, order_items are ON DELETE CASCADE
    await this.deletePaymentByOrder(id);
    await db.delete(schema.orders).where(eq(schema.orders.id, id));
  }
}

export const storage = new PostgresStorage();
