import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/lib/auth";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeft, Package, ShoppingCart as CartIcon, Users, DollarSign, Plus, Trash2, CheckCircle2, Trash } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";
import ProductForm from "@/components/ProductForm";
import { useToast } from "@/hooks/use-toast";

export default function AdminDashboard() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();
  const [showProductForm, setShowProductForm] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [stockEdits, setStockEdits] = useState<Record<string, string>>({});

  useEffect(() => {
    if (user && !user.isAdmin) {
      setLocation("/");
    }
  }, [user, setLocation]);

  const { data: orders = [], isLoading: ordersLoading, error: ordersError, refetch: refetchAdminOrders } = useQuery<any[]>({
    queryKey: ["/api/admin/orders"],
    enabled: !!user?.isAdmin,
    refetchOnWindowFocus: true,
    refetchInterval: 5000,
  });
  const confirmOrderMutation = useMutation({
    mutationFn: async (orderId: string) => {
      const response = await fetch(`/api/admin/orders/${orderId}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "confirmed" }),
      });
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Failed to confirm order");
      }
      return response.json();
    },
    onSuccess: () => {
      toast({ title: "Order confirmed" });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/orders"] });
      queryClient.invalidateQueries({ queryKey: ["/api/orders"] });
    },
    onError: (error: any) => {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    },
  });

  const deleteOrderMutation = useMutation({
    mutationFn: async (orderId: string) => {
      const response = await fetch(`/api/admin/orders/${orderId}`, { method: "DELETE" });
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Failed to delete order");
      }
    },
    onSuccess: () => {
      toast({ title: "Order deleted" });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/orders"] });
    },
    onError: (error: any) => {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    },
  });

  const { data: products = [], isLoading: productsLoading, error: productsError } = useQuery<any[]>({
    queryKey: ["/api/products"],
    enabled: !!user?.isAdmin,
  });

  const updateStockMutation = useMutation({
    mutationFn: async ({ id, stock }: { id: string; stock: number }) => {
      const response = await fetch(`/api/products/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ stock }),
      });
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Failed to update stock");
      }
      return response.json();
    },
    onSuccess: () => {
      toast({ title: "Stock Updated" });
      queryClient.invalidateQueries({ queryKey: ["/api/products"] });
    },
    onError: (error: any) => {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    },
  });

  const deleteProductMutation = useMutation({
    mutationFn: async (productId: string) => {
      const response = await fetch(`/api/products/${productId}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Failed to delete product");
      }
    },
    onSuccess: () => {
      toast({
        title: "Product Deleted",
        description: "The product has been successfully removed from the store.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/products"] });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to delete product",
        variant: "destructive",
      });
    },
  });

  if (!user) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Please Login</h1>
          <p className="text-muted-foreground mb-4">You need to be logged in to access this page.</p>
          <Button onClick={() => setLocation("/")}>Go to Store</Button>
        </div>
      </div>
    );
  }

  if (!user.isAdmin) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Access Denied</h1>
          <p className="text-muted-foreground mb-4">You need admin privileges to access this page.</p>
          <p className="text-sm text-muted-foreground mb-4">Current user: {user.name} (Admin: {user.isAdmin ? 'Yes' : 'No'})</p>
          <Button onClick={() => setLocation("/")}>Go to Store</Button>
        </div>
      </div>
    );
  }

  if (ordersLoading || productsLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Loading Dashboard...</h1>
          <p className="text-muted-foreground">Please wait while we fetch your data.</p>
        </div>
      </div>
    );
  }

  if (ordersError || productsError) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4 text-destructive">Error Loading Data</h1>
          <p className="text-muted-foreground mb-4">
            {ordersError?.message || productsError?.message || "Failed to load dashboard data"}
          </p>
          <div className="text-sm text-muted-foreground mb-4">
            <p>Orders Error: {ordersError?.message || 'None'}</p>
            <p>Products Error: {productsError?.message || 'None'}</p>
            <p>User: {user?.name} (Admin: {user?.isAdmin ? 'Yes' : 'No'})</p>
          </div>
          <Button onClick={() => window.location.reload()}>Retry</Button>
        </div>
      </div>
    );
  }

  const totalRevenue = orders.reduce((sum, order) => sum + parseFloat(order.totalAmount || 0), 0);
  const totalOrders = orders.length;
  const totalProducts = products.length;
  const lowStockProducts = products.filter((p: any) => p.stock < 10);

  return (
    <div className="min-h-screen bg-background">
      <div className="fixed top-4 right-4 z-50">
        <ThemeToggle />
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2" data-testid="text-admin-title">Admin Dashboard</h1>
            <p className="text-muted-foreground">Manage your store and view analytics</p>
            <p className="text-sm text-muted-foreground mt-1">
              Welcome, {user?.name} | Orders: {orders.length} | Products: {products.length}
            </p>
          </div>
          <div className="flex gap-2">
            <Button onClick={() => setShowProductForm(true)} data-testid="button-add-product">
              <Plus className="mr-2 h-4 w-4" />
              Add Product
            </Button>
            <Button variant="outline" onClick={() => refetchAdminOrders()}>
              Refresh
            </Button>
            <Button variant="outline" onClick={() => setLocation("/")} data-testid="button-back-to-store">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Store
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="text-total-revenue">${totalRevenue.toFixed(2)}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
              <CartIcon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="text-total-orders">{totalOrders}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-sm font-medium">Total Products</CardTitle>
              <Package className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="text-total-products">{totalProducts}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-sm font-medium">Low Stock Alert</CardTitle>
              <Package className="h-4 w-4 text-destructive" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-destructive" data-testid="text-low-stock">{lowStockProducts.length}</div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <Card>
            <CardHeader>
              <CardTitle>Recent Orders</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {orders.slice(0, 5).map((order) => (
                  <div key={order.id} className="flex items-center justify-between border-b pb-4 last:border-0 last:pb-0" data-testid={`order-${order.id}`}>
                    <div>
                      <p className="font-medium" data-testid={`text-order-customer-${order.id}`}>{order.customer?.name || 'Unknown'}</p>
                      <p className="text-sm text-muted-foreground">{new Date(order.createdAt).toLocaleDateString()}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant={order.status === 'pending' ? 'secondary' : 'default'} data-testid={`badge-order-status-${order.id}`}>
                        {order.status}
                      </Badge>
                      <p className="font-semibold" data-testid={`text-order-amount-${order.id}`}>${parseFloat(order.totalAmount).toFixed(2)}</p>
                      {order.status === 'pending' && (
                        <Button size="sm" onClick={() => confirmOrderMutation.mutate(order.id)} disabled={confirmOrderMutation.isPending}>
                          <CheckCircle2 className="mr-2 h-4 w-4" /> Confirm
                        </Button>
                      )}
                      <Button size="sm" variant="ghost" className="text-destructive" onClick={() => deleteOrderMutation.mutate(order.id)} disabled={deleteOrderMutation.isPending}>
                        <Trash className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
                {orders.length === 0 && (
                  <p className="text-center text-muted-foreground py-8" data-testid="text-no-orders">No orders yet</p>
                )}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>All Products</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {products.slice(0, 5).map((product: any) => (
                  <div key={product.id} className="flex items-center justify-between border-b pb-4 last:border-0 last:pb-0" data-testid={`product-${product.id}`}>
                    <div className="flex items-center gap-4">
                      <img src={product.imageUrl} alt={product.name} className="h-12 w-12 rounded object-cover" />
                      <div>
                        <p className="font-medium">{product.name}</p>
                        <p className="text-sm text-muted-foreground">${parseFloat(product.price).toFixed(2)}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-2">
                        <Input
                          type="number"
                          value={stockEdits[product.id] ?? String(product.stock)}
                          onChange={(e) => setStockEdits((s) => ({ ...s, [product.id]: e.target.value }))}
                          className="h-8 w-24"
                          aria-label={`Stock for ${product.name}`}
                        />
                        <Button
                          size="sm"
                          variant="secondary"
                          onClick={() =>
                            updateStockMutation.mutate({ id: product.id, stock: parseInt(stockEdits[product.id] ?? String(product.stock)) || 0 })
                          }
                          disabled={updateStockMutation.isPending}
                        >
                          Save
                        </Button>
                      </div>
                      <Badge variant={product.stock < 10 ? "destructive" : "secondary"}>{product.stock} in stock</Badge>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => deleteProductMutation.mutate(product.id)}
                        disabled={deleteProductMutation.isPending}
                        className="text-destructive hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
                {products.length === 0 && (
                  <p className="text-center text-muted-foreground py-8">No products yet</p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {lowStockProducts.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Low Stock Products</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {lowStockProducts.map((product: any) => (
                  <div key={product.id} className="flex items-center justify-between" data-testid={`low-stock-product-${product.id}`}>
                    <div className="flex items-center gap-4">
                      <img src={product.imageUrl} alt={product.name} className="h-12 w-12 rounded object-cover" />
                      <div>
                        <p className="font-medium">{product.name}</p>
                        <p className="text-sm text-muted-foreground">${parseFloat(product.price).toFixed(2)}</p>
                      </div>
                    </div>
                    <Badge variant="destructive" data-testid={`badge-stock-${product.id}`}>
                      {product.stock} left
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {showProductForm && (
          <ProductForm onClose={() => setShowProductForm(false)} />
        )}
      </div>
    </div>
  );
}
