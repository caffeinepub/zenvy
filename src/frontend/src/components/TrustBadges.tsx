import { Shield, Truck } from 'lucide-react';

export function TrustBadges() {
  return (
    <div className="flex flex-wrap gap-4">
      <div className="flex items-center gap-2 rounded-md border border-border/40 bg-muted/30 px-4 py-2">
        <Shield className="h-5 w-5 text-accent" />
        <span className="text-sm font-medium">Secure Payment</span>
      </div>
      <div className="flex items-center gap-2 rounded-md border border-border/40 bg-muted/30 px-4 py-2">
        <Truck className="h-5 w-5 text-accent" />
        <span className="text-sm font-medium">Fast Shipping</span>
      </div>
    </div>
  );
}
