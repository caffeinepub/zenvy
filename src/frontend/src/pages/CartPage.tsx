import { useCart } from '../cart/useCart';
import { Button } from '@/components/ui/button';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { useNavigate } from '@tanstack/react-router';

export default function CartPage() {
  const { items, updateQuantity, removeItem, getSubtotal } = useCart();
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <div className="py-16 text-center md:py-24">
        <h1 className="mb-4 text-3xl font-bold">Your Cart is Empty</h1>
        <p className="mb-8 text-muted-foreground">
          Add some products to get started!
        </p>
        <Button onClick={() => navigate({ to: '/shop' })}>Continue Shopping</Button>
      </div>
    );
  }

  return (
    <div className="py-12 md:py-16">
      <div className="container mx-auto max-w-4xl px-4 md:px-6">
        <h1 className="mb-8 text-3xl font-bold md:text-4xl">Shopping Cart</h1>

        <div className="space-y-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex gap-4 rounded-lg border border-border/40 bg-card p-4"
            >
              <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-md bg-muted">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between">
                <div>
                  <h3 className="font-semibold">{item.name}</h3>
                  <p className="text-sm text-muted-foreground">
                    ${item.price.toFixed(2)}
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <Button
                      size="icon"
                      variant="outline"
                      className="h-8 w-8"
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    >
                      <Minus className="h-4 w-4" />
                    </Button>
                    <span className="w-8 text-center">{item.quantity}</span>
                    <Button
                      size="icon"
                      variant="outline"
                      className="h-8 w-8"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>

                  <Button
                    size="icon"
                    variant="ghost"
                    className="h-8 w-8 text-destructive"
                    onClick={() => removeItem(item.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="text-right font-semibold">
                ${(item.price * item.quantity).toFixed(2)}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-lg border border-border/40 bg-muted/30 p-6">
          <div className="mb-4 flex items-center justify-between text-lg">
            <span className="font-semibold">Subtotal:</span>
            <span className="text-2xl font-bold">${getSubtotal().toFixed(2)}</span>
          </div>
          <Button
            size="lg"
            className="w-full"
            onClick={() => navigate({ to: '/checkout' })}
          >
            Proceed to Checkout
          </Button>
        </div>
      </div>
    </div>
  );
}
