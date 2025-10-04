import { Facebook, Twitter, Instagram, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Footer() {
  return (
    <footer className="border-t bg-muted/30">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-bold text-lg mb-4" data-testid="text-footer-brand">ShopHub</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Your trusted online shopping destination for premium products and exclusive deals.
            </p>
            <div className="flex gap-2">
              <Button variant="ghost" size="icon" data-testid="button-facebook">
                <Facebook className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" data-testid="button-twitter">
                <Twitter className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" data-testid="button-instagram">
                <Instagram className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Shop</h4>
            <ul className="space-y-2 text-sm">
              <li><button className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-all-products">All Products</button></li>
              <li><button className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-new-arrivals">New Arrivals</button></li>
              <li><button className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-best-sellers">Best Sellers</button></li>
              <li><button className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-sale">Sale</button></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-sm">
              <li><button className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-help-center">Help Center</button></li>
              <li><button className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-shipping">Shipping Info</button></li>
              <li><button className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-returns">Returns</button></li>
              <li><button className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-contact">Contact Us</button></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Newsletter</h4>
            <p className="text-sm text-muted-foreground mb-4">
              Subscribe for exclusive deals and updates
            </p>
            <div className="flex gap-2">
              <Input placeholder="Enter email" type="email" data-testid="input-newsletter" />
              <Button data-testid="button-subscribe">
                <Mail className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t text-center text-sm text-muted-foreground">
          <p data-testid="text-copyright">© 2024 ShopHub. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
