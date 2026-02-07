import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface FAQ {
    question: string;
    answer: string;
}
export interface Feature {
    title: string;
    description: string;
}
export interface PriceRange {
    max: bigint;
    min: bigint;
}
export interface ContactSubmission {
    name: string;
    email: string;
    message: string;
}
export interface Review {
    userId: Principal;
    productId: string;
    comment: string;
    rating: bigint;
}
export interface Product {
    id: string;
    features: Array<Feature>;
    faqs: Array<FAQ>;
    name: string;
    description: string;
    rating: number;
    price: PriceRange;
    images: Array<string>;
}
export interface backendInterface {
    addFAQ(productId: string, faq: FAQ): Promise<void>;
    addProduct(product: Product): Promise<void>;
    addReview(productId: string, rating: bigint, comment: string): Promise<void>;
    getAllContactSubmissions(): Promise<Array<ContactSubmission>>;
    getAllProducts(): Promise<Array<Product>>;
    getProduct(id: string): Promise<Product>;
    getProductReviews(productId: string): Promise<Array<Review>>;
    submitContactForm(name: string, email: string, message: string): Promise<void>;
}
