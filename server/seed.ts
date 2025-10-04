import { storage } from "./storage";
import { hashPassword } from "./auth";

export async function seedDatabase() {
  try {
    const existing = await storage.getAllCategories();
    if (existing.length > 0) {
      console.log('✓ Database already seeded');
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
      imageUrl: "/attached_assets/generated_images/Electronics_category_banner_dec1736c.png",
    });

    const accessoriesCategory = await storage.createCategory({
      name: "Accessories",
      description: "Premium accessories for your devices",
      imageUrl: "/attached_assets/generated_images/Accessories_category_banner_71e74d2b.png",
    });

    await storage.createProduct({
      name: "Premium Wireless Headphones",
      description: "High-quality wireless headphones with active noise cancellation",
      price: "199.99",
      imageUrl: "/attached_assets/generated_images/Wireless_headphones_product_69069bc7.png",
      categoryId: electronicsCategory.id,
      stock: 50,
      rating: "4.8",
    });

    await storage.createProduct({
      name: "Smart Watch Pro",
      description: "Advanced smartwatch with health tracking features",
      price: "299.99",
      imageUrl: "/attached_assets/generated_images/Smartwatch_product_photo_d6144e07.png",
      categoryId: electronicsCategory.id,
      stock: 30,
      rating: "4.7",
    });

    await storage.createProduct({
      name: "Mechanical Gaming Keyboard",
      description: "RGB mechanical keyboard with customizable switches",
      price: "149.99",
      imageUrl: "/attached_assets/generated_images/Mechanical_keyboard_product_53a4dd08.png",
      categoryId: accessoriesCategory.id,
      stock: 40,
      rating: "4.9",
    });

    await storage.createProduct({
      name: "Premium Laptop Backpack",
      description: "Durable laptop backpack with multiple compartments",
      price: "79.99",
      imageUrl: "/attached_assets/generated_images/Laptop_backpack_product_603bc025.png",
      categoryId: accessoriesCategory.id,
      stock: 60,
      rating: "4.6",
    });

    await storage.createProduct({
      name: "Wireless Ergonomic Mouse",
      description: "Comfortable ergonomic mouse for all-day use",
      price: "59.99",
      imageUrl: "/attached_assets/generated_images/Wireless_mouse_product_e8d14e29.png",
      categoryId: accessoriesCategory.id,
      stock: 75,
      rating: "4.5",
    });

    await storage.createProduct({
      name: "Portable Bluetooth Speaker",
      description: "Powerful portable speaker with 12-hour battery life",
      price: "89.99",
      imageUrl: "/attached_assets/generated_images/Bluetooth_speaker_product_ddbd04a8.png",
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
