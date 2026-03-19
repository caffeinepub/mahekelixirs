import Map "mo:core/Map";
import List "mo:core/List";
import Text "mo:core/Text";
import Runtime "mo:core/Runtime";
import Nat "mo:core/Nat";
import Array "mo:core/Array";
import Iter "mo:core/Iter";
import Order "mo:core/Order";

actor {
  type Product = {
    id : Nat;
    name : Text;
    description : Text;
    price : Nat; // Price in cents
    category : Text;
    stock : Nat;
  };

  module Product {
    let categoryOrder = [
      "Herbal Teas",
      "Tinctures",
      "Wellness Elixirs",
      "Essential Oils",
      "Supplements",
      "Accessories",
    ];

    func categoryCompare(cat1 : Text, cat2 : Text) : Order.Order {
      let pos1 = categoryOrder.keys().find(func(i) { categoryOrder[i] == cat1 });
      let pos2 = categoryOrder.keys().find(func(i) { categoryOrder[i] == cat2 });
      switch (pos1, pos2) {
        case (null, null) { #equal };
        case (null, ?_) { #greater };
        case (?_, null) { #less };
        case (?p1, ?p2) { Nat.compare(p1, p2) };
      };
    };

    func compareByCategory(prd1 : Product, prd2 : Product) : Order.Order {
      switch (categoryCompare(prd1.category, prd2.category)) {
        case (#equal) { Text.compare(prd1.name, prd2.name) };
        case (order) { order };
      };
    };

    func compareByPrice(product1 : Product, product2 : Product) : Order.Order {
      Nat.compare(product1.price, product2.price);
    };

    public func compareByName(product1 : Product, product2 : Product) : Order.Order {
      Text.compare(product1.name, product2.name);
    };

    public func compareByStock(product1 : Product, product2 : Product) : Order.Order {
      Nat.compare(product1.stock, product2.stock);
    };
  };

  type CartItem = {
    productId : Nat;
    quantity : Nat;
  };

  type ContactMessage = {
    id : Nat;
    name : Text;
    email : Text;
    message : Text;
  };

  type Cart = List.List<CartItem>;

  let initialProducts = [
    { id = 1; name = "Calm Chamomile"; description = "Soothing herbal tea for relaxation"; price = 799; category = "Herbal Teas"; stock = 50 },
    { id = 2; name = "Elderberry Elixir"; description = "Immune-boosting tincture"; price = 1299; category = "Tinctures"; stock = 30 },
    { id = 3; name = "Focus Blend"; description = "Adaptogenic herbal mix for mental clarity"; price = 1499; category = "Wellness Elixirs"; stock = 40 },
    { id = 4; name = "Sleepytime Tea"; description = "Herbal blend to support restful sleep"; price = 899; category = "Herbal Teas"; stock = 60 },
    { id = 5; name = "Digestive Bitters"; description = "Supports healthy digestion"; price = 1099; category = "Tinctures"; stock = 25 },
  ];

  var products = Map.empty<Nat, Product>();

  let contactMessages = Map.empty<Nat, ContactMessage>();
  let carts = Map.empty<Text, Cart>();

  var nextProductId = 6;
  var nextMessageId = 1;

  public query ({ caller }) func getAllProducts() : async [Product] {
    products.values().toArray();
  };

  public query ({ caller }) func getProductById(id : Nat) : async Product {
    switch (products.get(id)) {
      case (null) { Runtime.trap("Product not found") };
      case (?product) { product };
    };
  };

  public shared ({ caller }) func addContactMessage(name : Text, email : Text, message : Text) : async () {
    let newMessage : ContactMessage = {
      id = nextMessageId;
      name;
      email;
      message;
    };
    contactMessages.add(nextMessageId, newMessage);
    nextMessageId += 1;
  };

  public shared ({ caller }) func addToCart(userId : Text, productId : Nat, quantity : Nat) : async () {
    if (quantity == 0) { Runtime.trap("Quantity must be greater than 0") };
    let product = switch (products.get(productId)) {
      case (null) { Runtime.trap("Product not found") };
      case (?p) { p };
    };
    if (quantity > product.stock) {
      Runtime.trap("Cannot add more items than available in stock");
    };

    let cart = switch (carts.get(userId)) {
      case (null) { List.empty<CartItem>() };
      case (?existingCart) { existingCart };
    };

    let existingItemIndex = cart.keys().find(func(i) { cart.at(i).productId == productId });
    switch (existingItemIndex) {
      case (null) {
        let newItem : CartItem = { productId; quantity };
        cart.add(newItem);
      };
      case (?index) {
        let items = cart.toArray();
        let updatedCart = List.empty<CartItem>();
        for ((i, item) in items.enumerate()) {
          if (i == index) {
            let updatedItem : CartItem = {
              productId;
              quantity = item.quantity + quantity;
            };
            if (updatedItem.quantity > product.stock) {
              Runtime.trap("Cannot add more items than available in stock");
            };
            updatedCart.add(updatedItem);
          } else {
            updatedCart.add(item);
          };
        };
        carts.add(userId, updatedCart);
      };
    };

    if (existingItemIndex == null) {
      carts.add(userId, cart);
    };
  };

  public query ({ caller }) func viewCart(userId : Text) : async [CartItem] {
    switch (carts.get(userId)) {
      case (null) { [] };
      case (?cart) { cart.toArray() };
    };
  };

  public shared ({ caller }) func clearCart(userId : Text) : async () {
    carts.remove(userId);
  };

  public query ({ caller }) func getProductsByCategory(category : Text) : async [Product] {
    products.values().toArray().filter(
      func(product) {
        product.category == category;
      }
    );
  };
};
