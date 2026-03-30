import { Minus, Plus, Trash2 } from 'lucide-react';
import type { CartItem } from '@/context/CartContext';
import { useCart } from '@/context/CartContext';
import { toast } from 'sonner';

export default function CartItemRow({ item }: { item: CartItem }) {
  const { updateQuantity, removeFromCart } = useCart();

  return (
    <div className="flex gap-4 p-4 bg-card rounded-xl animate-fade-in" style={{ boxShadow: 'var(--shadow-card)' }}>
      <img src={item.image} alt={item.title} className="w-20 h-20 md:w-24 md:h-24 object-cover rounded-lg" />
      <div className="flex-1 min-w-0">
        <h3 className="font-body font-semibold text-card-foreground text-sm md:text-base truncate">{item.title}</h3>
        <p className="text-xs text-muted-foreground mt-0.5">{item.category}</p>
        <p className="font-heading font-bold text-foreground mt-1">${item.price.toFixed(2)}</p>
      </div>
      <div className="flex flex-col items-end justify-between">
        <button
          onClick={() => { removeFromCart(item.id); toast.info(`${item.title} removed from cart`); }}
          className="p-1.5 text-muted-foreground hover:text-destructive transition-colors"
          aria-label="Remove item"
        >
          <Trash2 className="w-4 h-4" />
        </button>
        <div className="flex items-center gap-2 bg-muted rounded-lg">
          <button
            onClick={() => updateQuantity(item.id, item.quantity - 1)}
            className="p-1.5 text-foreground hover:text-accent transition-colors"
            aria-label="Decrease quantity"
          >
            <Minus className="w-3.5 h-3.5" />
          </button>
          <span className="font-body font-semibold text-sm w-6 text-center text-foreground">{item.quantity}</span>
          <button
            onClick={() => updateQuantity(item.id, item.quantity + 1)}
            className="p-1.5 text-foreground hover:text-accent transition-colors"
            aria-label="Increase quantity"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
