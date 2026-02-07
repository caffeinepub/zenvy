import { useGetAllProducts } from '../hooks/useQueries';
import { ProductGrid } from '../components/ProductGrid';
import { Loader2 } from 'lucide-react';

export default function ShopPage() {
  const { data: products, isLoading } = useGetAllProducts();

  return (
    <div className="py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-4xl font-bold md:text-5xl">Shop All Products</h1>
          <p className="text-lg text-muted-foreground">
            Discover our collection of smart, practical products.
          </p>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
          </div>
        ) : products && products.length > 0 ? (
          <ProductGrid products={products} />
        ) : (
          <div className="py-12 text-center">
            <p className="text-muted-foreground">No products available yet.</p>
          </div>
        )}
      </div>
    </div>
  );
}
