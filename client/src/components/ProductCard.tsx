import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star, ShoppingCart, Eye, Image as ImageIcon } from "lucide-react";
import { useState } from "react";

interface ProductCardProps {
  id: string;
  name: string;
  price: string;
  image: string;
  rating: string;
  inStock?: boolean;
  onAddToCart?: (id: string) => void;
  onViewDetails?: (id: string) => void;
}

export default function ProductCard({
  id,
  name,
  price,
  image,
  rating = "4.5",
  inStock = true,
  onAddToCart,
  onViewDetails
}: ProductCardProps) {
  const [imageError, setImageError] = useState(false);
  const [imageLoading, setImageLoading] = useState(true);

  const handleImageError = () => {
    setImageError(true);
    setImageLoading(false);
  };

  const handleImageLoad = () => {
    setImageLoading(false);
  };

  return (
    <Card className="group overflow-hidden hover-elevate" data-testid={`card-product-${id}`}>
      <div className="aspect-[4/3] overflow-hidden bg-muted relative">
        {imageLoading && (
          <div className="absolute inset-0 flex items-center justify-center bg-muted">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          </div>
        )}
        {imageError ? (
          <div className="h-full w-full flex items-center justify-center bg-muted">
            <div className="text-center">
              <ImageIcon className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
              <p className="text-sm text-muted-foreground">Image not available</p>
            </div>
          </div>
        ) : (
          <img
            src={image}
            alt={name}
            className="h-full w-full object-cover transition-transform group-hover:scale-105"
            data-testid={`img-product-${id}`}
            onError={handleImageError}
            onLoad={handleImageLoad}
            crossOrigin="anonymous"
          />
        )}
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
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <p className="text-2xl font-semibold" data-testid={`text-price-${id}`}>
              ${price}
            </p>
            {!inStock && (
              <Badge variant="destructive">Out of Stock</Badge>
            )}
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              className="flex-1"
              onClick={() => {
                onViewDetails?.(id);
                console.log('View details:', id);
              }}
              data-testid={`button-view-details-${id}`}
            >
              <Eye className="h-4 w-4 mr-1" />
              View Details
            </Button>
            <Button
              size="sm"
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
      </div>
    </Card>
  );
}
