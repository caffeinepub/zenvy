import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";
import Order "mo:core/Order";
import Array "mo:core/Array";
import Principal "mo:core/Principal";

actor {
  type PriceRange = {
    min : Nat;
    max : Nat;
  };

  type Feature = {
    title : Text;
    description : Text;
  };

  type FAQ = {
    question : Text;
    answer : Text;
  };

  type Product = {
    id : Text;
    name : Text;
    description : Text;
    price : PriceRange;
    features : [Feature];
    faqs : [FAQ];
    images : [Text];
    rating : Float;
  };

  type Review = {
    userId : Principal;
    productId : Text;
    rating : Nat;
    comment : Text;
  };

  type ContactSubmission = {
    name : Text;
    email : Text;
    message : Text;
  };

  module Product {
    public func compare(product1 : Product, product2 : Product) : Order.Order {
      Text.compare(product1.id, product2.id);
    };
  };

  let products = Map.empty<Text, Product>();
  let reviews = Map.empty<Principal, Review>();
  let contactSubmissions = Map.empty<Nat, ContactSubmission>();
  var submissionCounter = 0;

  // Product Management
  public shared ({ caller }) func addProduct(product : Product) : async () {
    if (products.containsKey(product.id)) { Runtime.trap("Product with this ID already exists.") };
    products.add(product.id, product);
  };

  public query ({ caller }) func getProduct(id : Text) : async Product {
    switch (products.get(id)) {
      case (null) { Runtime.trap("Product not found") };
      case (?product) { product };
    };
  };

  public query ({ caller }) func getAllProducts() : async [Product] {
    products.values().toArray().sort();
  };

  // Review Management
  public shared ({ caller }) func addReview(productId : Text, rating : Nat, comment : Text) : async () {
    assert (rating >= 1 and rating <= 5);
    let review : Review = {
      userId = caller;
      productId;
      rating;
      comment;
    };
    reviews.add(caller, review);
  };

  public query ({ caller }) func getProductReviews(productId : Text) : async [Review] {
    reviews.values().toArray().filter(
      func(review) {
        review.productId == productId;
      }
    );
  };

  // FAQ Management
  public shared ({ caller }) func addFAQ(productId : Text, faq : FAQ) : async () {
    switch (products.get(productId)) {
      case (null) { Runtime.trap("Product not found") };
      case (?product) {
        let updatedProduct = {
          product with
          faqs = product.faqs.concat([faq]);
        };
        products.add(productId, updatedProduct);
      };
    };
  };

  // Contact Submission Management
  public shared ({ caller }) func submitContactForm(name : Text, email : Text, message : Text) : async () {
    let submission : ContactSubmission = {
      name;
      email;
      message;
    };
    contactSubmissions.add(submissionCounter, submission);
    submissionCounter += 1;
  };

  public query ({ caller }) func getAllContactSubmissions() : async [ContactSubmission] {
    contactSubmissions.values().toArray();
  };
};
