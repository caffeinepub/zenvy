import { Lightbulb, Zap, Truck, Shield } from 'lucide-react';

const benefits = [
  {
    icon: Lightbulb,
    title: 'Smart Design',
    description: 'Thoughtfully designed products that blend form and function.',
  },
  {
    icon: Zap,
    title: 'Easy to Use',
    description: 'Intuitive products that work right out of the box.',
  },
  {
    icon: Truck,
    title: 'Fast Shipping',
    description: 'Quick delivery to get your products to you faster.',
  },
  {
    icon: Shield,
    title: 'Trusted Quality',
    description: 'Premium materials and rigorous quality standards.',
  },
];

export function BenefitsSection() {
  return (
    <section className="bg-muted/30 py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;
            return (
              <div key={benefit.title} className="text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-accent/10">
                  <Icon className="h-8 w-8 text-accent" />
                </div>
                <h3 className="mb-2 text-lg font-semibold">{benefit.title}</h3>
                <p className="text-sm text-muted-foreground">{benefit.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
