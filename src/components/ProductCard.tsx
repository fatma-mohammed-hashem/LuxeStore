import { Link } from 'react-router-dom';
import { ShoppingCart, Star } from 'lucide-react';
import type { Product } from '@/context/CartContext';
import { useCart } from '@/context/CartContext';
import { toast } from 'sonner';

interface Props {
  product: Product;
  index?: number;
}

export default function ProductCard({ product, index = 0 }: Props) {
  const { addToCart } = useCart();

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart(product);
    toast.success(`${product.title} added to cart`);
  };

  return (
    <div className="product-card group" style={{ animationDelay: `${index * 80}ms` }}>
      <Link to={`/products/${product.id}`}>
        <div className="relative overflow-hidden aspect-square bg-muted">
          <img
            src={product.image}
            alt={product.title}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/5 transition-colors duration-300" />
        </div>
      </Link>
      <div className="p-4">
        <div className="flex items-center gap-1 mb-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`w-3.5 h-3.5 ${i < Math.round(product.rating) ? 'fill-accent text-accent' : 'text-border fill-border'}`}
            />
          ))}
          <span className="text-xs text-muted-foreground ml-1">{product.rating}</span>
        </div>
        <Link to={`/products/${product.id}`}>
          <h3 className="font-body font-semibold text-card-foreground text-sm mb-1 line-clamp-1 hover:text-primary transition-colors">
            {product.title}
          </h3>
        </Link>
        <p className="text-xs text-muted-foreground mb-3">{product.category}</p>
        <div className="flex items-center justify-between">
          <span className="font-heading text-lg font-bold text-foreground">${product.price.toFixed(2)}</span>
          <button onClick={handleAdd} className="btn-accent !px-3 !py-2 text-xs flex items-center gap-1.5">
            <ShoppingCart className="w-3.5 h-3.5" />
            Add
          </button>
        </div>
      </div>
    </div>
  );
}
