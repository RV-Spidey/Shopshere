import { Card } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";

interface CategoryCardProps {
  id: string;
  name: string;
  image: string;
  productCount?: number;
  onClick?: (id: string) => void;
}

export default function CategoryCard({ id, name, image, productCount, onClick }: CategoryCardProps) {
  return (
    <Card
      className="group overflow-hidden cursor-pointer hover-elevate active-elevate-2"
      onClick={() => {
        onClick?.(id);
        console.log('Category clicked:', id);
      }}
      data-testid={`card-category-${id}`}
    >
      <div className="relative h-48 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent z-10" />
        <img
          src={image}
          alt={name}
          className="h-full w-full object-cover transition-transform group-hover:scale-105"
          data-testid={`img-category-${id}`}
        />
        <div className="absolute bottom-0 left-0 right-0 p-4 z-20">
          <h3 className="text-xl font-semibold text-white mb-1" data-testid={`text-category-name-${id}`}>
            {name}
          </h3>
          {productCount && (
            <p className="text-sm text-white/80" data-testid={`text-product-count-${id}`}>
              {productCount} Products
            </p>
          )}
          <ArrowRight className="absolute bottom-4 right-4 h-5 w-5 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
      </div>
    </Card>
  );
}
