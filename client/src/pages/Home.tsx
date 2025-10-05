import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { useAuth } from "@/lib/auth";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ProductCard from "@/components/ProductCard";
import CategoryCard from "@/components/CategoryCard";
import ShoppingCart from "@/components/ShoppingCart";
import Footer from "@/components/Footer";
import ThemeToggle from "@/components/ThemeToggle";
import AuthDialog from "@/components/AuthDialog";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import type { Product, Category, CartItem, Product as ProductType } from "@shared/schema";

interface CartItemWithProduct extends CartItem {
  product: ProductType;
}

import heroImage from '@assets/generated_images/Hero_banner_lifestyle_image_1846eee0.png';

export default function Home() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [cartOpen, setCartOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);

  // Use products from database instead of hardcoded ones
  const { data: products = [] } = useQuery<Product[]>({
    queryKey: ["/api/products"],
  });

  const { data: categories = [] } = useQuery<Category[]>({
    queryKey: ["/api/categories"],
  });

  const { data: cartItems = [] } = useQuery<CartItemWithProduct[]>({
    queryKey: ["/api/cart"],
    enabled: !!user,
  });

  // User orders (to show pending/placed state), fetched only when logged in
  const { data: orders = [] } = useQuery<any[]>({
    queryKey: ["/api/orders"],
    enabled: !!user,
  });
  const pendingOrders = Array.isArray(orders) ? orders.filter((o) => o.status === "pending") : [];
  const confirmedOrders = Array.isArray(orders) ? orders.filter((o) => o.status !== "pending") : [];

  // Derive category-specific product lists
  const electronicsCategory = categories.find(c => c.name.toLowerCase() === "electronics");
  const accessoriesCategory = categories.find(c => c.name.toLowerCase() === "accessories");
  const electronicsProducts = electronicsCategory ? products.filter(p => p.categoryId === electronicsCategory.id) : [];
  const accessoriesProducts = accessoriesCategory ? products.filter(p => p.categoryId === accessoriesCategory.id) : [];

  const addToCartMutation = useMutation({
    mutationFn: async (productId: string) => {
      const res = await apiRequest("POST", "/api/cart", { productId, quantity: 1 });
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/cart"] });
      toast({ title: "Added to cart" });
    },
    onError: (error: any) => {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    },
  });

  const handleAddToCart = (productId: string) => {
    if (!user) {
      setAuthOpen(true);
      toast({ title: "Please login to add items to cart" });
      return;
    }
    addToCartMutation.mutate(productId);
  };

  const handleViewDetails = (productId: string) => {
    const product = products.find(p => p.id === productId);
    if (product) {
      toast({ 
        title: `${product.name} Details`, 
        description: `Price: $${product.price} | Rating: ${product.rating || "0"}/5 | Stock: ${product.stock} available` 
      });
    }
  };

  const cartItemCount = cartItems.reduce((sum: number, item: CartItemWithProduct) => sum + item.quantity, 0);

  const scrollToProducts = () => {
    const productsSection = document.querySelector('[data-testid="text-featured-title"]')?.closest('section');
    if (productsSection) {
      productsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToDeals = () => {
    const dealsSection = document.querySelector('[data-testid="text-promo-title"]')?.closest('section');
    if (dealsSection) {
      dealsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <div className="fixed top-4 right-4 z-50">
        <ThemeToggle />
      </div>

      <Header 
        cartItemCount={cartItemCount}
        onCartClick={() => {
          if (!user) {
            setAuthOpen(true);
            return;
          }
          setCartOpen(true);
        }}
        onAccountClick={() => setAuthOpen(true)}
      />

      <main className="flex-1">
        <Hero 
          imageUrl={heroImage} 
          onShopNow={scrollToProducts}
          onViewDeals={scrollToDeals}
        />

        {user && (pendingOrders.length > 0 || confirmedOrders.length > 0) && (
          <section className="container mx-auto px-4 pt-4">
            {pendingOrders.length > 0 && (
              <div className="mb-4 rounded-md border bg-yellow-50 text-yellow-900 p-4">
                <p className="font-medium">You have {pendingOrders.length} pending {pendingOrders.length === 1 ? "order" : "orders"}.</p>
                <p className="text-sm opacity-80">Once the admin confirms, the status will change to placed.</p>
              </div>
            )}
            {confirmedOrders.length > 0 && (
              <div className="mb-4 rounded-md border bg-emerald-50 text-emerald-900 p-4">
                <p className="font-medium">Recent orders</p>
                <p className="text-sm opacity-80">Your latest order status: {confirmedOrders[0].status}</p>
              </div>
            )}
          </section>
        )}

        <section className="container mx-auto px-4 py-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold font-[family-name:var(--font-sans)]" data-testid="text-categories-title">
              Shop by Category
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {categories.map((category) => (
              <CategoryCard 
                key={category.id} 
                id={category.id}
                name={category.name}
                image={category.imageUrl || ''}
              />
            ))}
          </div>
        </section>

        {electronicsProducts.length > 0 && (
          <section className="container mx-auto px-4 py-16">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-bold font-[family-name:var(--font-sans)]" data-testid="text-featured-title">
                Electronics
              </h2>
              <Badge variant="secondary" className="text-sm">Top Picks</Badge>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {electronicsProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  id={product.id}
                  name={product.name}
                  price={product.price}
                  image={product.imageUrl}
                  rating={product.rating || "0"}
                  inStock={product.stock > 0}
                  onAddToCart={handleAddToCart}
                  onViewDetails={handleViewDetails}
                />
              ))}
            </div>
          </section>
        )}

        {accessoriesProducts.length > 0 && (
          <section className="container mx-auto px-4 py-8">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-bold font-[family-name:var(--font-sans)]">
                Accessories
              </h2>
              <Badge variant="secondary" className="text-sm">Great Deals</Badge>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {accessoriesProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  id={product.id}
                  name={product.name}
                  price={product.price}
                  image={product.imageUrl}
                  rating={product.rating || "0"}
                  inStock={product.stock > 0}
                  onAddToCart={handleAddToCart}
                  onViewDetails={handleViewDetails}
                />
              ))}
            </div>
          </section>
        )}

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

      <AuthDialog open={authOpen} onOpenChange={setAuthOpen} />
    </div>
  );
}
