export default function AboutPage() {
  return (
    <div className="py-16 md:py-24">
      <div className="container mx-auto max-w-4xl px-4 md:px-6">
        <h1 className="mb-8 text-center text-4xl font-bold md:text-5xl">About Zenvy</h1>
        
        <div className="prose prose-lg mx-auto">
          <p className="text-lg leading-relaxed text-muted-foreground">
            Zenvy is a modern e-commerce brand dedicated to bringing you smart, useful, and
            affordable products for everyday life. We believe that the best products are those
            that seamlessly integrate into your daily routine, making life easier and more
            enjoyable.
          </p>

          <h2 className="mt-12 text-2xl font-bold">Our Mission</h2>
          <p className="text-lg leading-relaxed text-muted-foreground">
            We're on a mission to discover and curate practical products that combine
            intelligent design with real-world functionality. Every item in our collection is
            carefully selected to ensure it meets our high standards for quality, usability,
            and value.
          </p>

          <h2 className="mt-12 text-2xl font-bold">Why Choose Zenvy?</h2>
          <ul className="space-y-4 text-lg text-muted-foreground">
            <li>
              <strong className="text-foreground">Smart Design:</strong> Products that are
              thoughtfully designed to solve real problems.
            </li>
            <li>
              <strong className="text-foreground">Quality First:</strong> We never compromise
              on quality, ensuring every product meets rigorous standards.
            </li>
            <li>
              <strong className="text-foreground">Affordable Pricing:</strong> Premium
              products at prices that make sense for everyday life.
            </li>
            <li>
              <strong className="text-foreground">Customer Focus:</strong> Your satisfaction
              is our priority, from browsing to delivery and beyond.
            </li>
          </ul>

          <p className="mt-12 text-lg leading-relaxed text-muted-foreground">
            Join thousands of satisfied customers who have discovered the Zenvy difference.
            We're here to make your everyday life smarter, easier, and more enjoyable.
          </p>
        </div>
      </div>
    </div>
  );
}
