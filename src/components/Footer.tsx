import { Link } from 'react-router-dom';
import { Package } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-border bg-secondary/50 mt-20">
      <div className="container mx-auto px-4 md:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center gap-2 font-heading text-xl font-bold text-primary mb-3">
              <Package className="w-6 h-6" />
              LuxeStore
            </Link>
            <p className="text-muted-foreground text-sm max-w-sm">
              Premium products curated for modern living. Quality, style, and sustainability in every item we offer.
            </p>
          </div>
          <div>
            <h4 className="font-heading font-semibold text-foreground mb-3">Shop</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/products" className="hover:text-primary transition-colors">All Products</Link></li>
              <li><Link to="/products" className="hover:text-primary transition-colors">New Arrivals</Link></li>
              <li><Link to="/products" className="hover:text-primary transition-colors">Best Sellers</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-heading font-semibold text-foreground mb-3">Support</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><span className="hover:text-primary transition-colors cursor-pointer">Contact Us</span></li>
              <li><span className="hover:text-primary transition-colors cursor-pointer">FAQ</span></li>
              <li><span className="hover:text-primary transition-colors cursor-pointer">Shipping & Returns</span></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-border mt-8 pt-6 text-center text-sm text-muted-foreground">
          © 2026 LuxeStore. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
