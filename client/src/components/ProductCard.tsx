import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star, ShoppingCart } from "lucide-react";

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  image: string;
  rating?: number;
  inStock?: boolean;
  onAddToCart?: (id: string) => void;
}

export default function ProductCard({
  id,
  name,
  price,
  image,
  rating = 4.5,
  inStock = true,
  onAddToCart
}: ProductCardProps) {
  return (
    <Card className="group overflow-hidden hover-elevate" data-testid={`card-product-${id}`}>
      <div className="aspect-[4/3] overflow-hidden bg-muted">
        <img
          src={image}
          alt={name}
          className="h-full w-full object-cover transition-transform group-hover:scale-105"
          data-testid={`img-product-${id}`}
        />
      </div>
      <div className="p-4 space-y-3">
        <div className="space-y-1">
          <h3 className="font-medium line-clamp-2" data-testid={`text-product-name-${id}`}>
            {name}
          </h3>
          <div className="flex items-center gap-1">
            <Star className="h-4 w-4 fill-primary text-primary" />
            <span className="text-sm text-muted-foreground" data-testid={`text-rating-${id}`}>
              {rating}
            </span>
          </div>
        </div>
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="text-2xl font-semibold" data-testid={`text-price-${id}`}>
              ${price.toFixed(2)}
            </p>
            {!inStock && (
              <Badge variant="destructive" className="mt-1">Out of Stock</Badge>
            )}
          </div>
          <Button
            size="icon"
            disabled={!inStock}
            onClick={() => {
              onAddToCart?.(id);
              console.log('Added to cart:', id);
            }}
            data-testid={`button-add-to-cart-${id}`}
          >
            <ShoppingCart className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
}
