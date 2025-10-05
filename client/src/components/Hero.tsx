import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

interface HeroProps {
  title?: string;
  subtitle?: string;
  imageUrl: string;
  onShopNow?: () => void;
  onViewDeals?: () => void;
}

export default function Hero({ 
  title = "Discover Premium Products",
  subtitle = "Shop the latest collection with exclusive deals and free shipping",
  imageUrl,
  onShopNow,
  onViewDeals
}: HeroProps) {
  return (
    <div className="relative h-[70vh] w-full overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent z-10" />
      <img
        src={imageUrl}
        alt="Hero banner"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="relative z-20 container mx-auto px-4 h-full flex items-center">
        <div className="max-w-2xl">
          <h2 
            className="text-4xl md:text-6xl font-bold text-white mb-4 font-[family-name:var(--font-sans)]"
            data-testid="text-hero-title"
          >
            {title}
          </h2>
          <p className="text-lg md:text-xl text-white/90 mb-8" data-testid="text-hero-subtitle">
            {subtitle}
          </p>
          <div className="flex flex-wrap gap-4">
            <Button
              size="lg"
              onClick={() => {
                onShopNow?.();
                console.log('Shop now clicked');
              }}
              className="backdrop-blur-sm bg-white/10 hover:bg-white/20 border border-white/20"
              data-testid="button-shop-now"
            >
              Shop Now
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => {
                onViewDeals?.();
                console.log('View deals clicked');
              }}
              className="backdrop-blur-sm bg-white/5 hover:bg-white/15 border-white/30 text-white"
              data-testid="button-view-deals"
            >
              View Deals
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
