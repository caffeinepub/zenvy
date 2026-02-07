export default function ShippingPolicyPage() {
  return (
    <div className="py-16 md:py-24">
      <div className="container mx-auto max-w-4xl px-4 md:px-6">
        <h1 className="mb-8 text-4xl font-bold">Shipping Policy</h1>
        
        <div className="prose prose-lg max-w-none space-y-8">
          <section>
            <h2 className="mb-4 text-2xl font-bold">Processing Time</h2>
            <p className="text-muted-foreground">
              All orders are processed within 1-2 business days. Orders are not shipped or
              delivered on weekends or holidays. If we are experiencing a high volume of
              orders, shipments may be delayed by a few days. Please allow additional days in
              transit for delivery.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-bold">Shipping Rates & Delivery Estimates</h2>
            <p className="text-muted-foreground">
              Shipping charges for your order will be calculated and displayed at checkout.
              We offer free standard shipping on all orders over $50. Delivery times vary
              depending on your location:
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-6 text-muted-foreground">
              <li>Standard Shipping: 5-7 business days</li>
              <li>Express Shipping: 2-3 business days</li>
              <li>Overnight Shipping: 1 business day</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-bold">Shipment Confirmation & Order Tracking</h2>
            <p className="text-muted-foreground">
              You will receive a shipment confirmation email once your order has shipped
              containing your tracking number(s). The tracking number will be active within
              24 hours.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-bold">International Shipping</h2>
            <p className="text-muted-foreground">
              We currently ship to select international destinations. International shipping
              rates and delivery times vary by location. Please note that international
              orders may be subject to import duties and taxes, which are the responsibility
              of the customer.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-bold">Damaged or Lost Packages</h2>
            <p className="text-muted-foreground">
              If your package arrives damaged or goes missing during transit, please contact
              us immediately at support@zenvy.com. We will work with the shipping carrier to
              resolve the issue and ensure you receive your order.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
