import { storage } from "./storage";
import { hashPassword } from "./auth";

export async function seedDatabase() {
  try {
    const existing = await storage.getAllCategories();
    if (existing.length > 0) {
      console.log('✓ Database already seeded, updating category images...');
      
      // Update existing categories with new images
      for (const category of existing) {
        if (category.name === "Electronics") {
          await storage.updateCategory(category.id, {
            imageUrl: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=800&h=400&fit=crop&crop=center"
          });
          console.log('✓ Updated Electronics category image');
        } else if (category.name === "Accessories") {
          await storage.updateCategory(category.id, {
            imageUrl: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&h=400&fit=crop&crop=center"
          });
          console.log('✓ Updated Accessories category image');
        }
      }
      return;
    }

    const adminPassword = await hashPassword("admin123");
    await storage.createCustomer({
      email: "admin@shophub.com",
      password: adminPassword,
      name: "Admin User",
      isAdmin: true,
    });

    const userPassword = await hashPassword("user123");
    await storage.createCustomer({
      email: "user@example.com",
      password: userPassword,
      name: "John Doe",
      isAdmin: false,
    });

    const electronicsCategory = await storage.createCategory({
      name: "Electronics",
      description: "Latest electronic gadgets and devices",
      imageUrl: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=800&h=400&fit=crop&crop=center",
    });

    const accessoriesCategory = await storage.createCategory({
      name: "Accessories",
      description: "Premium accessories for your devices",
      imageUrl: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&h=400&fit=crop&crop=center",
    });

    await storage.createProduct({
      name: "Premium Wireless Headphones",
      description: "High-quality wireless headphones with active noise cancellation",
      price: "199.99",
      imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop&crop=center",
      categoryId: electronicsCategory.id,
      stock: 50,
      rating: "4.8",
    });

    await storage.createProduct({
      name: "Smart Watch Pro",
      description: "Advanced smartwatch with health tracking features",
      price: "299.99",
      imageUrl: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop&crop=center",
      categoryId: electronicsCategory.id,
      stock: 30,
      rating: "4.7",
    });

    await storage.createProduct({
      name: "Mechanical Gaming Keyboard",
      description: "RGB mechanical keyboard with customizable switches",
      price: "149.99",
      imageUrl: "https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=500&h=500&fit=crop&crop=center",
      categoryId: accessoriesCategory.id,
      stock: 40,
      rating: "4.9",
    });

    await storage.createProduct({
      name: "Premium Laptop Backpack",
      description: "Durable laptop backpack with multiple compartments",
      price: "79.99",
      imageUrl: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&h=500&fit=crop&crop=center",
      categoryId: accessoriesCategory.id,
      stock: 60,
      rating: "4.6",
    });

    await storage.createProduct({
      name: "Wireless Ergonomic Mouse",
      description: "Comfortable ergonomic mouse for all-day use",
      price: "59.99",
      imageUrl: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=500&h=500&fit=crop&crop=center",
      categoryId: accessoriesCategory.id,
      stock: 75,
      rating: "4.5",
    });

    await storage.createProduct({
      name: "Portable Bluetooth Speaker",
      description: "Powerful portable speaker with 12-hour battery life",
      price: "89.99",
      imageUrl: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500&h=500&fit=crop&crop=center",
      categoryId: electronicsCategory.id,
      stock: 45,
      rating: "4.8",
    });

    console.log('✓ Database seeded successfully');
    console.log('✓ Admin user: admin@shophub.com / admin123');
    console.log('✓ Test user: user@example.com / user123');
  } catch (error) {
    console.error('Seed error:', error);
  }
}
