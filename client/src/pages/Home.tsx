import { useState } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ProductCard from "@/components/ProductCard";
import CategoryCard from "@/components/CategoryCard";
import ShoppingCart from "@/components/ShoppingCart";
import Footer from "@/components/Footer";
import ThemeToggle from "@/components/ThemeToggle";
import { Badge } from "@/components/ui/badge";

import heroImage from '@assets/generated_images/Hero_banner_lifestyle_image_1846eee0.png';
import headphonesImage from '@assets/generated_images/Wireless_headphones_product_69069bc7.png';
import smartwatchImage from '@assets/generated_images/Smartwatch_product_photo_d6144e07.png';
import keyboardImage from '@assets/generated_images/Mechanical_keyboard_product_53a4dd08.png';
import backpackImage from '@assets/generated_images/Laptop_backpack_product_603bc025.png';
import mouseImage from '@assets/generated_images/Wireless_mouse_product_e8d14e29.png';
import speakerImage from '@assets/generated_images/Bluetooth_speaker_product_ddbd04a8.png';
import electronicsCategory from '@assets/generated_images/Electronics_category_banner_dec1736c.png';
import accessoriesCategory from '@assets/generated_images/Accessories_category_banner_71e74d2b.png';

export default function Home() {
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<any[]>([]);

  const products = [
    { id: '1', name: 'Premium Wireless Headphones', price: 199.99, image: headphonesImage, rating: 4.8 },
    { id: '2', name: 'Smart Watch Pro', price: 299.99, image: smartwatchImage, rating: 4.7 },
    { id: '3', name: 'Mechanical Gaming Keyboard', price: 149.99, image: keyboardImage, rating: 4.9 },
    { id: '4', name: 'Premium Laptop Backpack', price: 79.99, image: backpackImage, rating: 4.6 },
    { id: '5', name: 'Wireless Ergonomic Mouse', price: 59.99, image: mouseImage, rating: 4.5 },
    { id: '6', name: 'Portable Bluetooth Speaker', price: 89.99, image: speakerImage, rating: 4.8 },
  ];

  const categories = [
    { id: 'electronics', name: 'Electronics', image: electronicsCategory, productCount: 250 },
    { id: 'accessories', name: 'Accessories', image: accessoriesCategory, productCount: 180 },
  ];

  const handleAddToCart = (productId: string) => {
    const product = products.find(p => p.id === productId);
    if (product) {
      setCartItems(prev => {
        const existing = prev.find(item => item.id === productId);
        if (existing) {
          return prev.map(item => 
            item.id === productId 
              ? { ...item, quantity: item.quantity + 1 }
              : item
          );
        }
        return [...prev, { ...product, quantity: 1 }];
      });
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <div className="fixed top-4 right-4 z-50">
        <ThemeToggle />
      </div>

      <Header 
        cartItemCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
        onCartClick={() => setCartOpen(true)}
      />

      <main className="flex-1">
        <Hero imageUrl={heroImage} />

        <section className="container mx-auto px-4 py-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold font-[family-name:var(--font-sans)]" data-testid="text-categories-title">
              Shop by Category
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {categories.map((category) => (
              <CategoryCard key={category.id} {...category} />
            ))}
          </div>
        </section>

        <section className="container mx-auto px-4 py-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold font-[family-name:var(--font-sans)]" data-testid="text-featured-title">
              Featured Products
            </h2>
            <Badge variant="secondary" className="text-sm">New Arrivals</Badge>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                {...product}
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>
        </section>

        <section className="bg-primary text-primary-foreground py-12">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4" data-testid="text-promo-title">
              Free Shipping on Orders Over $50
            </h2>
            <p className="text-lg opacity-90" data-testid="text-promo-subtitle">
              Shop now and enjoy fast, free delivery on your favorite products
            </p>
          </div>
        </section>
      </main>

      <Footer />

      <ShoppingCart
        open={cartOpen}
        onOpenChange={setCartOpen}
        items={cartItems}
      />
    </div>
  );
}
