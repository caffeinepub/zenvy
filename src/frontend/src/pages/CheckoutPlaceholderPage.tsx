import { useCart } from '../cart/useCart';
import { Button } from '@/components/ui/button';
import { useNavigate } from '@tanstack/react-router';
import { AlertCircle } from 'lucide-react';

export default function CheckoutPlaceholderPage() {
  const { items, getSubtotal } = useCart();
  const navigate = useNavigate();

  return (
    <div className="py-16 md:py-24">
      <div className="container mx-auto max-w-2xl px-4 md:px-6">
        <div className="mb-8 rounded-lg border border-accent/20 bg-accent/10 p-6">
          <div className="flex gap-4">
            <AlertCircle className="h-6 w-6 flex-shrink-0 text-accent" />
            <div>
              <h2 className="mb-2 text-lg font-semibold">Demo Checkout</h2>
              <p className="text-sm text-muted-foreground">
                This is a demonstration checkout page. No actual payment processing is
                implemented. In a production environment, this would integrate with a payment
                provider.
              </p>
            </div>
          </div>
        </div>

        <h1 className="mb-8 text-3xl font-bold">Order Summary</h1>

        <div className="mb-8 space-y-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between rounded-lg border border-border/40 bg-card p-4"
            >
              <div className="flex items-center gap-4">
                <div className="h-16 w-16 overflow-hidden rounded-md bg-muted">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <h3 className="font-semibold">{item.name}</h3>
                  <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                </div>
              </div>
              <span className="font-semibold">
                ${(item.price * item.quantity).toFixed(2)}
              </span>
            </div>
          ))}
        </div>

        <div className="mb-8 rounded-lg border border-border/40 bg-muted/30 p-6">
          <div className="mb-2 flex justify-between">
            <span>Subtotal:</span>
            <span>${getSubtotal().toFixed(2)}</span>
          </div>
          <div className="mb-2 flex justify-between">
            <span>Shipping:</span>
            <span>FREE</span>
          </div>
          <div className="border-t border-border/40 pt-2">
            <div className="flex justify-between text-lg font-bold">
              <span>Total:</span>
              <span>${getSubtotal().toFixed(2)}</span>
            </div>
          </div>
        </div>

        <div className="flex gap-4">
          <Button variant="outline" className="flex-1" onClick={() => navigate({ to: '/cart' })}>
            Back to Cart
          </Button>
          <Button className="flex-1" onClick={() => navigate({ to: '/shop' })}>
            Continue Shopping
          </Button>
        </div>
      </div>
    </div>
  );
}
