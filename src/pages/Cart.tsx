import { Link } from 'react-router-dom';
import { ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import CartItemRow from '@/components/CartItemRow';

export default function Cart() {
  const { items, totalPrice } = useCart();
  const subtotal = totalPrice;
  const shipping = subtotal > 75 ? 0 : 9.99;
  const total = subtotal + shipping;

  if (items.length === 0) {
    return (
      <main className="container mx-auto px-4 py-20 text-center animate-fade-in">
        <ShoppingBag className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
        <h1 className="section-heading mb-2">Your Cart is Empty</h1>
        <p className="text-muted-foreground font-body mb-6">Looks like you haven't added anything yet.</p>
        <Link to="/products" className="btn-accent inline-flex items-center gap-2">
          Start Shopping <ArrowRight className="w-5 h-5" />
        </Link>
      </main>
    );
  }

  return (
    <main className="container mx-auto px-4 md:px-6 py-10">
      <h1 className="section-heading mb-8">Shopping Cart</h1>
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {items.map(item => (
            <CartItemRow key={item.id} item={item} />
          ))}
        </div>

        <div className="bg-card rounded-xl p-6 h-fit" style={{ boxShadow: 'var(--shadow-card)' }}>
          <h2 className="font-heading font-bold text-lg text-foreground mb-4">Order Summary</h2>
          <div className="space-y-3 text-sm font-body">
            <div className="flex justify-between text-muted-foreground">
              <span>Subtotal</span>
              <span className="text-foreground font-semibold">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-muted-foreground">
              <span>Shipping</span>
              <span className="text-foreground font-semibold">{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
            </div>
            <div className="border-t border-border pt-3 flex justify-between text-foreground font-bold text-base">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
          <Link to="/checkout" className="btn-accent w-full flex items-center justify-center gap-2 mt-6">
            Checkout <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </main>
  );
}
