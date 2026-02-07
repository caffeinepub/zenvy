import { useParams, useNavigate } from '@tanstack/react-router';
import { useGetProduct } from '../hooks/useQueries';
import { ProductGallery } from '../components/ProductGallery';
import { FAQAccordion } from '../components/FAQAccordion';
import { TrustBadges } from '../components/TrustBadges';
import { Button } from '@/components/ui/button';
import { useCart } from '../cart/useCart';
import { Loader2, Check } from 'lucide-react';
import { useState } from 'react';

export default function ProductDetailPage() {
  const { productId } = useParams({ from: '/product/$productId' });
  const navigate = useNavigate();
  const { data: product, isLoading } = useGetProduct(productId);
  const { addItem } = useCart();
  const [addedToCart, setAddedToCart] = useState(false);

  const handleAddToCart = () => {
    if (product) {
      addItem({
        id: product.id,
        name: product.name,
        price: Number(product.price.min) / 100,
        image: product.images[0],
        quantity: 1,
      });
      setAddedToCart(true);
      setTimeout(() => setAddedToCart(false), 2000);
    }
  };

  const handleBuyNow = () => {
    if (product) {
      addItem({
        id: product.id,
        name: product.name,
        price: Number(product.price.min) / 100,
        image: product.images[0],
        quantity: 1,
      });
      navigate({ to: '/checkout' });
    }
  };

  if (isLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="py-16 text-center">
        <h1 className="mb-4 text-2xl font-bold">Product not found</h1>
        <Button onClick={() => navigate({ to: '/shop' })}>Back to Shop</Button>
      </div>
    );
  }

  const displayPrice =
    product.price.min === product.price.max
      ? `$${Number(product.price.min) / 100}`
      : `$${Number(product.price.min) / 100} - $${Number(product.price.max) / 100}`;

  return (
    <div className="py-12 md:py-16">
      <div className="container mx-auto px-4 md:px-6">
        {/* Product Info */}
        <div className="mb-16 grid gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Gallery */}
          <div>
            <ProductGallery images={product.images} productName={product.name} />
          </div>

          {/* Details */}
          <div>
            <h1 className="mb-4 text-3xl font-bold md:text-4xl">{product.name}</h1>
            <div className="mb-6">
              <span className="text-3xl font-bold">{displayPrice}</span>
            </div>
            <p className="mb-6 text-lg text-muted-foreground">{product.description}</p>

            {/* Features */}
            {product.features.length > 0 && (
              <div className="mb-8">
                <h3 className="mb-4 text-lg font-semibold">Key Benefits</h3>
                <ul className="space-y-2">
                  {product.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-accent" />
                      <div>
                        <span className="font-medium">{feature.title}</span>
                        {feature.description && (
                          <p className="text-sm text-muted-foreground">
                            {feature.description}
                          </p>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Actions */}
            <div className="mb-6 flex flex-col gap-3 sm:flex-row">
              <Button
                size="lg"
                className="flex-1"
                onClick={handleAddToCart}
                disabled={addedToCart}
              >
                {addedToCart ? (
                  <>
                    <Check className="mr-2 h-5 w-5" />
                    Added to Cart
                  </>
                ) : (
                  'Add to Cart'
                )}
              </Button>
              <Button size="lg" variant="outline" className="flex-1" onClick={handleBuyNow}>
                Buy Now
              </Button>
            </div>

            {/* Trust Badges */}
            <TrustBadges />
          </div>
        </div>

        {/* FAQ Section */}
        {product.faqs.length > 0 && (
          <div className="mx-auto max-w-3xl">
            <h2 className="mb-8 text-center text-2xl font-bold md:text-3xl">
              Frequently Asked Questions
            </h2>
            <FAQAccordion faqs={product.faqs} />
          </div>
        )}
      </div>
    </div>
  );
}
