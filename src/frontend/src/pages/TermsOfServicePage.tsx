export default function TermsOfServicePage() {
  return (
    <div className="py-16 md:py-24">
      <div className="container mx-auto max-w-4xl px-4 md:px-6">
        <h1 className="mb-8 text-4xl font-bold">Terms of Service</h1>
        
        <div className="prose prose-lg max-w-none space-y-8">
          <section>
            <p className="text-muted-foreground">
              Last updated: February 6, 2026
            </p>
            <p className="mt-4 text-muted-foreground">
              Please read these Terms of Service carefully before using the Zenvy website and
              purchasing our products.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-bold">Agreement to Terms</h2>
            <p className="text-muted-foreground">
              By accessing and using this website, you accept and agree to be bound by these
              Terms of Service. If you do not agree to these terms, please do not use our
              website or purchase our products.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-bold">Use of Website</h2>
            <p className="text-muted-foreground">
              You may use our website for lawful purposes only. You agree not to:
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-6 text-muted-foreground">
              <li>Violate any applicable laws or regulations</li>
              <li>Infringe on intellectual property rights</li>
              <li>Transmit harmful or malicious code</li>
              <li>Attempt to gain unauthorized access to our systems</li>
              <li>Use automated systems to access the website without permission</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-bold">Product Information</h2>
            <p className="text-muted-foreground">
              We strive to provide accurate product descriptions and pricing. However, we do
              not warrant that product descriptions, pricing, or other content is accurate,
              complete, or error-free. We reserve the right to correct errors and update
              information at any time without prior notice.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-bold">Orders and Payments</h2>
            <p className="text-muted-foreground">
              By placing an order, you represent that you are authorized to use the payment
              method provided. We reserve the right to refuse or cancel any order for any
              reason, including suspected fraud or unauthorized transactions.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-bold">Intellectual Property</h2>
            <p className="text-muted-foreground">
              All content on this website, including text, graphics, logos, images, and
              software, is the property of Zenvy and is protected by copyright and trademark
              laws. You may not reproduce, distribute, or create derivative works without our
              express written permission.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-bold">Limitation of Liability</h2>
            <p className="text-muted-foreground">
              To the fullest extent permitted by law, Zenvy shall not be liable for any
              indirect, incidental, special, consequential, or punitive damages arising from
              your use of our website or products.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-bold">Governing Law</h2>
            <p className="text-muted-foreground">
              These Terms of Service are governed by and construed in accordance with
              applicable laws. Any disputes shall be resolved in the appropriate courts.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-bold">Changes to Terms</h2>
            <p className="text-muted-foreground">
              We reserve the right to modify these Terms of Service at any time. Changes will
              be effective immediately upon posting. Your continued use of the website
              constitutes acceptance of the modified terms.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-bold">Contact Information</h2>
            <p className="text-muted-foreground">
              If you have questions about these Terms of Service, please contact us at
              legal@zenvy.com.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
