import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, ArrowLeft } from 'lucide-react';
import { useCart } from '@/context/CartContext';

export default function Checkout() {
  const { items, totalPrice, clearCart } = useCart();
  const [placed, setPlaced] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', address: '' });

  const shipping = totalPrice > 75 ? 0 : 9.99;
  const total = totalPrice + shipping;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPlaced(true);
    clearCart();
  };

  if (placed) {
    return (
      <main className="container mx-auto px-4 py-20 text-center animate-scale-in">
        <CheckCircle className="w-20 h-20 text-accent mx-auto mb-4" />
        <h1 className="font-heading text-3xl font-bold text-foreground mb-2">Order Placed!</h1>
        <p className="text-muted-foreground font-body mb-6">
          Thank you, {form.name}! Your order has been confirmed and will be delivered shortly.
        </p>
        <Link to="/products" className="btn-primary inline-flex items-center gap-2">
          Continue Shopping
        </Link>
      </main>
    );
  }

  if (items.length === 0) {
    return (
      <main className="container mx-auto px-4 py-20 text-center">
        <p className="text-muted-foreground font-body mb-4">Your cart is empty. Add some products first.</p>
        <Link to="/products" className="btn-accent inline-flex items-center gap-2">
          Browse Products
        </Link>
      </main>
    );
  }

  return (
    <main className="container mx-auto px-4 md:px-6 py-10">
      <Link to="/cart" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors mb-8 font-body">
        <ArrowLeft className="w-4 h-4" /> Back to Cart
      </Link>
      <h1 className="section-heading mb-8">Checkout</h1>

      <div className="grid lg:grid-cols-2 gap-10">
        <form onSubmit={handleSubmit} className="space-y-5">
          <h2 className="font-heading font-bold text-lg text-foreground">Shipping Details</h2>
          {[
            { label: 'Full Name', key: 'name' as const, type: 'text', placeholder: 'John Doe' },
            { label: 'Phone Number', key: 'phone' as const, type: 'tel', placeholder: '+1 (555) 123-4567' },
          ].map(f => (
            <div key={f.key}>
              <label className="block text-sm font-body font-semibold text-foreground mb-1.5">{f.label}</label>
              <input
                type={f.type}
                required
                placeholder={f.placeholder}
                value={form[f.key]}
                onChange={e => setForm(prev => ({ ...prev, [f.key]: e.target.value }))}
                className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm font-body focus:outline-none focus:ring-2 focus:ring-accent/50 transition-shadow"
              />
            </div>
          ))}
          <div>
            <label className="block text-sm font-body font-semibold text-foreground mb-1.5">Shipping Address</label>
            <textarea
              required
              placeholder="123 Main St, City, State, ZIP"
              rows={3}
              value={form.address}
              onChange={e => setForm(prev => ({ ...prev, address: e.target.value }))}
              className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm font-body focus:outline-none focus:ring-2 focus:ring-accent/50 transition-shadow resize-none"
            />
          </div>
          <button type="submit" className="btn-accent w-full text-base mt-2">
            Place Order — ${total.toFixed(2)}
          </button>
        </form>

        <div className="bg-card rounded-xl p-6 h-fit" style={{ boxShadow: 'var(--shadow-card)' }}>
          <h2 className="font-heading font-bold text-lg text-foreground mb-4">Order Summary</h2>
          <div className="space-y-3 max-h-64 overflow-y-auto">
            {items.map(item => (
              <div key={item.id} className="flex gap-3 items-center">
                <img src={item.image} alt={item.title} className="w-12 h-12 rounded-lg object-cover" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-body font-semibold text-card-foreground truncate">{item.title}</p>
                  <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                </div>
                <p className="text-sm font-body font-semibold text-foreground">${(item.price * item.quantity).toFixed(2)}</p>
              </div>
            ))}
          </div>
          <div className="border-t border-border mt-4 pt-4 space-y-2 text-sm font-body">
            <div className="flex justify-between text-muted-foreground">
              <span>Subtotal</span>
              <span className="text-foreground">${totalPrice.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-muted-foreground">
              <span>Shipping</span>
              <span className="text-foreground">{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
            </div>
            <div className="flex justify-between text-foreground font-bold text-base pt-2 border-t border-border">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
