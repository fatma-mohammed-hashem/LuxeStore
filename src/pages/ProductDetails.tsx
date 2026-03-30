import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Minus, Plus, ShoppingCart, Star } from 'lucide-react';
import { useProduct } from '@/hooks/useProducts';
import { useCart } from '@/context/CartContext';
import { Spinner } from '@/components/Loader';
import { toast } from 'sonner';

export default function ProductDetails() {
  const { id } = useParams();
  const { product, loading } = useProduct(Number(id));
  const { addToCart } = useCart();
  const [qty, setQty] = useState(1);

  if (loading) return <Spinner />;
  if (!product) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <p className="text-muted-foreground text-lg">Product not found.</p>
        <Link to="/products" className="btn-primary inline-flex items-center gap-2 mt-4">
          <ArrowLeft className="w-4 h-4" /> Back to Products
        </Link>
      </div>
    );
  }

  const handleAdd = () => {
    addToCart(product, qty);
    toast.success(`${product.title} added to cart`);
    setQty(1);
  };

  return (
    <main className="container mx-auto px-4 md:px-6 py-10 animate-fade-up">
      <Link to="/products" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors mb-8 font-body">
        <ArrowLeft className="w-4 h-4" /> Back to Products
      </Link>

      <div className="grid md:grid-cols-2 gap-10">
        <div className="rounded-xl overflow-hidden bg-muted aspect-square">
          <img src={product.image} alt={product.title} className="w-full h-full object-cover" />
        </div>

        <div className="flex flex-col justify-center">
          <p className="text-xs font-body font-semibold text-accent uppercase tracking-wider">{product.category}</p>
          <h1 className="font-heading text-3xl md:text-4xl font-bold text-foreground mt-2">{product.title}</h1>

          <div className="flex items-center gap-1 mt-3">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className={`w-4 h-4 ${i < Math.round(product.rating) ? 'fill-accent text-accent' : 'text-border fill-border'}`} />
            ))}
            <span className="text-sm text-muted-foreground ml-1.5 font-body">{product.rating} / 5</span>
          </div>

          <p className="font-heading text-3xl font-bold text-foreground mt-6">${product.price.toFixed(2)}</p>

          <p className="text-muted-foreground font-body leading-relaxed mt-4">{product.description}</p>

          <div className="flex items-center gap-4 mt-8">
            <div className="flex items-center gap-3 bg-muted rounded-lg px-1">
              <button onClick={() => setQty(q => Math.max(1, q - 1))} className="p-2 text-foreground hover:text-accent transition-colors" aria-label="Decrease">
                <Minus className="w-4 h-4" />
              </button>
              <span className="font-body font-semibold w-8 text-center text-foreground">{qty}</span>
              <button onClick={() => setQty(q => q + 1)} className="p-2 text-foreground hover:text-accent transition-colors" aria-label="Increase">
                <Plus className="w-4 h-4" />
              </button>
            </div>
            <button onClick={handleAdd} className="btn-accent flex-1 flex items-center justify-center gap-2">
              <ShoppingCart className="w-5 h-5" /> Add to Cart
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
