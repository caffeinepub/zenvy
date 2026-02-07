import { useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { BenefitsSection } from '../components/BenefitsSection';
import { ProductGrid } from '../components/ProductGrid';
import { useGetAllProducts } from '../hooks/useQueries';
import { Loader2 } from 'lucide-react';

export default function HomePage() {
  const navigate = useNavigate();
  const { data: products, isLoading } = useGetAllProducts();

  const featuredProduct = products?.[0];
  const trendingProducts = products?.slice(0, 4) || [];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-muted/50 to-background py-20 md:py-32">
        <div className="container mx-auto px-4 text-center md:px-6">
          <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-6xl lg:text-7xl">
            Smart Products for Everyday Living
          </h1>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-muted-foreground md:text-xl">
            Discover trending, practical products designed to make life easier.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              size="lg"
              className="min-w-[160px]"
              onClick={() => navigate({ to: '/shop' })}
            >
              Shop Now
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="min-w-[160px]"
              onClick={() => navigate({ to: '/shop' })}
            >
              Explore Products
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Product */}
      {featuredProduct && (
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4 md:px-6">
            <h2 className="mb-12 text-center text-3xl font-bold md:text-4xl">
              Featured Product
            </h2>
            <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2 md:items-center">
              <div className="order-2 md:order-1">
                <h3 className="mb-4 text-2xl font-bold md:text-3xl">
                  {featuredProduct.name}
                </h3>
                <p className="mb-6 text-lg text-muted-foreground">
                  {featuredProduct.description}
                </p>
                <div className="mb-6">
                  <span className="text-3xl font-bold">
                    ${Number(featuredProduct.price.min) / 100}
                  </span>
                </div>
                <Button
                  size="lg"
                  onClick={() =>
                    navigate({
                      to: '/product/$productId',
                      params: { productId: featuredProduct.id },
                    })
                  }
                >
                  View Details
                </Button>
              </div>
              <div className="order-1 md:order-2">
                <div className="aspect-square overflow-hidden rounded-lg bg-muted">
                  <img
                    src={featuredProduct.images[0]}
                    alt={featuredProduct.name}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Benefits Section */}
      <BenefitsSection />

      {/* Trending Now */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="mb-12 text-center text-3xl font-bold md:text-4xl">
            Trending Now
          </h2>
          {isLoading ? (
            <div className="flex justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
            </div>
          ) : trendingProducts.length > 0 ? (
            <ProductGrid products={trendingProducts} />
          ) : (
            <p className="text-center text-muted-foreground">No products available yet.</p>
          )}
        </div>
      </section>
    </div>
  );
}
