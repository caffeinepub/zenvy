# Specification

## Summary
**Goal:** Build a modern, mobile-first Zenvy e-commerce storefront with required pages, a featured product detail experience, a minimal cart, and supporting backend APIs for products and contact submissions.

**Planned changes:**
- Add a site-wide responsive layout with header (brand “Zenvy”, Home/Shop/About/Contact links, cart entrypoint with item count) and a footer (social links + links to Shipping/Refund/Privacy/Terms).
- Create routes/pages: Home, Shop/Products, Product Detail, About Us, Contact Us, Shipping Policy, Refund Policy, Privacy Policy, Terms of Service.
- Implement the Home page structure (hero with exact headline/subheading and CTAs to Shop, featured product, benefits with four icon items, Trending Now section).
- Implement a Shop/Products listing page with product cards (image, name, price) linking to product detail pages.
- Implement the Product Detail page for “Zenvy™ Smart Motion Sensor LED Night Light” with image gallery, benefits bullets, Add to Cart/Buy Now, trust badges, and an FAQ.
- Implement a minimal cart (add, update quantity, remove, subtotal, client-side persistence) with a cart page or drawer accessible from the header.
- Add backend product catalog query APIs (list products; fetch product by id/slug) providing all fields needed for UI rendering.
- Add Contact form (name, email, message) with client validation; store submissions in backend and expose a query endpoint to list recent messages.
- Apply a consistent modern/minimal/premium visual theme (black & white with a single soft accent color, modern typography, generous whitespace).
- Add and use generated static image assets under `frontend/public/assets/generated` for brand/product visuals and UI icons/badges.

**User-visible outcome:** Users can browse Zenvy’s pages, view products and the featured product’s details, add items to a persistent cart, and submit a contact message; policy pages and consistent navigation/footer are available across the site.
