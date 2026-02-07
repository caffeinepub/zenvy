export default function RefundPolicyPage() {
  return (
    <div className="py-16 md:py-24">
      <div className="container mx-auto max-w-4xl px-4 md:px-6">
        <h1 className="mb-8 text-4xl font-bold">Refund Policy</h1>
        
        <div className="prose prose-lg max-w-none space-y-8">
          <section>
            <h2 className="mb-4 text-2xl font-bold">30-Day Return Policy</h2>
            <p className="text-muted-foreground">
              We want you to be completely satisfied with your purchase. If you're not happy
              with your order for any reason, you may return it within 30 days of delivery
              for a full refund or exchange.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-bold">Return Conditions</h2>
            <p className="text-muted-foreground">
              To be eligible for a return, your item must be:
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-6 text-muted-foreground">
              <li>Unused and in the same condition that you received it</li>
              <li>In the original packaging</li>
              <li>Accompanied by proof of purchase</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-bold">How to Return an Item</h2>
            <p className="text-muted-foreground">
              To initiate a return, please contact our customer service team at
              support@zenvy.com with your order number and reason for return. We will provide
              you with a return shipping label and instructions.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-bold">Refund Processing</h2>
            <p className="text-muted-foreground">
              Once we receive your return, we will inspect the item and process your refund
              within 5-7 business days. The refund will be issued to your original payment
              method. Please note that it may take additional time for your bank or credit
              card company to process the refund.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-bold">Exchanges</h2>
            <p className="text-muted-foreground">
              If you need to exchange an item for a different size, color, or product, please
              contact us at support@zenvy.com. We'll be happy to help you find the perfect
              replacement.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-bold">Non-Returnable Items</h2>
            <p className="text-muted-foreground">
              Certain items cannot be returned for hygiene and safety reasons, including
              opened personal care products and items marked as final sale.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
