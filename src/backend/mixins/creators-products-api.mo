import List    "mo:core/List";
import Map     "mo:core/Map";
import Time    "mo:core/Time";
import Runtime "mo:core/Runtime";
import Common  "../types/common";
import Types   "../types/creators-products";
import Lib     "../lib/creators-products";

mixin (
  profiles        : Map.Map<Principal, Types.CreatorProfile>,
  slugIndex       : Map.Map<Text, Principal>,
  products        : List.List<Types.Product>,
  analyticsEvents : List.List<Types.AnalyticsEvent>,
  orders          : List.List<Types.Order>,
  counters        : Common.Counters,
  stripeConfig    : Common.StripeConfig,
) {

  // --- Creator Profile ---

  public shared ({ caller }) func createCreatorProfile(
    input : Types.CreatorProfileInput,
  ) : async Types.CreatorProfile {
    switch (profiles.get(caller)) {
      case (?_) { Runtime.trap("Profile already exists") };
      case null {};
    };
    switch (slugIndex.get(input.slug)) {
      case (?_) { Runtime.trap("Slug already taken") };
      case null {};
    };
    let now = Time.now();
    let profile = Lib.newProfile(caller, input, now);
    profiles.add(caller, profile);
    slugIndex.add(input.slug, caller);
    profile;
  };

  public shared ({ caller }) func updateCreatorProfile(
    input : Types.CreatorProfileInput,
  ) : async Types.CreatorProfile {
    let existing = switch (profiles.get(caller)) {
      case (?p) { p };
      case null { Runtime.trap("Profile not found") };
    };
    if (existing.slug != input.slug) {
      switch (slugIndex.get(input.slug)) {
        case (?_) { Runtime.trap("Slug already taken") };
        case null {};
      };
      slugIndex.remove(existing.slug);
      slugIndex.add(input.slug, caller);
    };
    let now = Time.now();
    let updated = existing.updateProfile(input, now);
    profiles.add(caller, updated);
    updated;
  };

  public query func getCreatorProfile(
    principal : Principal,
  ) : async ?Types.CreatorProfile {
    profiles.get(principal);
  };

  public query func getCreatorBySlug(
    slug : Text,
  ) : async ?Types.CreatorProfile {
    switch (slugIndex.get(slug)) {
      case null { null };
      case (?principal) { profiles.get(principal) };
    };
  };

  // --- Products ---

  public shared ({ caller }) func createProduct(
    input : Types.ProductInput,
  ) : async Types.Product {
    switch (profiles.get(caller)) {
      case null { Runtime.trap("Creator profile not found") };
      case (?_) {};
    };
    let id = counters.nextProductId;
    counters.nextProductId += 1;
    let now = Time.now();
    let product = Lib.newProduct(id, caller, input, now);
    products.add(product);
    product;
  };

  public shared ({ caller }) func updateProduct(
    id    : Types.ProductId,
    input : Types.ProductInput,
  ) : async Types.Product {
    let existing = switch (products.find(func(p : Types.Product) : Bool = p.id == id)) {
      case (?p) { p };
      case null { Runtime.trap("Product not found") };
    };
    if (existing.creatorId != caller) {
      Runtime.trap("Unauthorized: not your product");
    };
    let now = Time.now();
    let updated = existing.updateProduct(input, now);
    products.mapInPlace(func(p : Types.Product) : Types.Product {
      if (p.id == id) updated else p
    });
    updated;
  };

  public shared ({ caller }) func deleteProduct(
    id : Types.ProductId,
  ) : async Bool {
    let existing = switch (products.find(func(p : Types.Product) : Bool = p.id == id)) {
      case (?p) { p };
      case null { return false };
    };
    if (existing.creatorId != caller) {
      Runtime.trap("Unauthorized: not your product");
    };
    let remaining = products.filter(func(p : Types.Product) : Bool = p.id != id);
    products.clear();
    products.addAll(remaining.values());
    true;
  };

  public query func getProduct(
    id : Types.ProductId,
  ) : async ?Types.Product {
    products.find(func(p : Types.Product) : Bool = p.id == id);
  };

  public query func listProductsByCreator(
    creatorId : Principal,
  ) : async [Types.Product] {
    products.filter(func(p : Types.Product) : Bool = p.creatorId == creatorId and p.published).toArray();
  };

  public shared query ({ caller }) func listMyProducts() : async [Types.Product] {
    products.filter(func(p : Types.Product) : Bool = p.creatorId == caller).toArray();
  };

  // --- Analytics ---

  public shared func recordProductView(
    productId : Types.ProductId,
  ) : async () {
    let now = Time.now();
    analyticsEvents.add({ productId; kind = #view; timestamp = now });
    products.mapInPlace(func(p : Types.Product) : Types.Product {
      if (p.id == productId) { { p with viewCount = p.viewCount + 1 } } else p
    });
  };

  public shared func recordProductClick(
    productId : Types.ProductId,
  ) : async () {
    let now = Time.now();
    analyticsEvents.add({ productId; kind = #click; timestamp = now });
    products.mapInPlace(func(p : Types.Product) : Types.Product {
      if (p.id == productId) { { p with clickCount = p.clickCount + 1 } } else p
    });
  };

  public shared query ({ caller }) func getAnalytics(
    range : Types.TimeRange,
  ) : async Types.AnalyticsSummary {
    let now = Time.now();
    let myProductIds = products.filter(func(p : Types.Product) : Bool = p.creatorId == caller).map<Types.Product, Types.ProductId>(func(p : Types.Product) : Types.ProductId = p.id);
    let myEvents = analyticsEvents.filter(func(e : Types.AnalyticsEvent) : Bool {
      myProductIds.find(func(id : Types.ProductId) : Bool = id == e.productId) != null
    });
    let myOrders = orders.filter(func(o : Types.Order) : Bool = o.creatorId == caller);
    Lib.aggregateAnalytics(myEvents, products, myOrders, range, now);
  };

  // --- Orders ---

  public shared func createOrder(
    input : Types.OrderInput,
  ) : async Types.Order {
    let product = switch (products.find(func(p : Types.Product) : Bool = p.id == input.productId)) {
      case (?p) { p };
      case null { Runtime.trap("Product not found") };
    };
    let id = counters.nextOrderId;
    counters.nextOrderId += 1;
    let now = Time.now();
    let order : Types.Order = {
      id                    = id;
      productId             = input.productId;
      creatorId             = product.creatorId;
      buyerEmail            = input.buyerEmail;
      amount                = input.amount;
      currency              = input.currency;
      status                = #pending;
      stripePaymentIntentId = input.stripePaymentIntentId;
      createdAt             = now;
    };
    orders.add(order);
    order;
  };

  public shared ({ caller }) func updateOrderStatus(
    orderId : Types.OrderId,
    status  : Types.OrderStatus,
  ) : async Types.Order {
    let existing = switch (orders.find(func(o : Types.Order) : Bool = o.id == orderId)) {
      case (?o) { o };
      case null { Runtime.trap("Order not found") };
    };
    let updated = existing.setOrderStatus(status);
    orders.mapInPlace(func(o : Types.Order) : Types.Order {
      if (o.id == orderId) updated else o
    });
    updated;
  };

  public shared query ({ caller }) func listOrdersByCreator() : async [Types.Order] {
    orders.filter(func(o : Types.Order) : Bool = o.creatorId == caller)
          .reverse()
          .toArray();
  };

  public shared query ({ caller }) func getCreatorRevenue() : async Nat {
    orders.foldLeft<Nat, Types.Order>(0, func(acc, o) {
      if (o.creatorId == caller and o.status == #completed) {
        acc + o.amount
      } else acc
    });
  };

  public shared func confirmStripePayment(
    paymentIntentId : Text,
    status          : Types.OrderStatus,
  ) : async () {
    orders.mapInPlace(func(o : Types.Order) : Types.Order {
      if (o.stripePaymentIntentId == paymentIntentId) {
        { o with status }
      } else o
    });
  };
};
