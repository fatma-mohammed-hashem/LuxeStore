import { Link } from 'react-router-dom';
import { ArrowRight, Truck, Shield, RefreshCw } from 'lucide-react';
import heroBanner from '@/assets/hero-banner.jpg';
import { useProducts } from '@/hooks/useProducts';
import ProductCard from '@/components/ProductCard';
import { ProductGridSkeleton } from '@/components/Loader';

export default function Index() {
  const { products, loading } = useProducts();
  const featured = products.slice(0, 4);

  return (
    <main>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroBanner} alt="Premium products" className="w-full h-full object-cover" width={1920} height={800} />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-primary/40" />
        </div>
        <div className="relative container mx-auto px-4 md:px-6 py-24 md:py-36">
          <div className="max-w-xl animate-fade-up">
            <h1 className="font-heading text-4xl md:text-6xl font-bold text-primary-foreground leading-tight">
              Curated for<br />Modern Living
            </h1>
            <p className="text-primary-foreground/80 text-lg mt-4 font-body">
              Discover premium products designed for those who appreciate quality, style, and sustainability.
            </p>
            <Link to="/products" className="btn-accent inline-flex items-center gap-2 mt-8 text-base">
              Shop Now <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Trust badges */}
      <section className="border-b border-border bg-card">
        <div className="container mx-auto px-4 md:px-6 py-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            {[
              { icon: Truck, title: 'Free Shipping', desc: 'On orders over $75' },
              { icon: Shield, title: 'Secure Checkout', desc: '100% protected payments' },
              { icon: RefreshCw, title: 'Easy Returns', desc: '30-day return policy' },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex items-center justify-center gap-3">
                <Icon className="w-6 h-6 text-accent flex-shrink-0" />
                <div className="text-left">
                  <p className="font-body font-semibold text-sm text-foreground">{title}</p>
                  <p className="text-xs text-muted-foreground">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="container mx-auto px-4 md:px-6 py-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="section-heading">Featured Products</h2>
          <Link to="/products" className="text-sm font-body font-medium text-accent hover:underline flex items-center gap-1">
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        {loading ? (
          <ProductGridSkeleton count={4} />
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {featured.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        )}
      </section>

      {/* CTA Banner */}
      <section className="bg-primary">
        <div className="container mx-auto px-4 md:px-6 py-16 text-center">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary-foreground">
            Ready to Elevate Your Style?
          </h2>
          <p className="text-primary-foreground/70 mt-3 max-w-md mx-auto font-body">
            Browse our full collection and find pieces that speak to you.
          </p>
          <Link to="/products" className="btn-accent inline-flex items-center gap-2 mt-6">
            Explore Collection <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </main>
  );
}
