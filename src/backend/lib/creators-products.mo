import List    "mo:core/List";
import Map     "mo:core/Map";
import Types   "../types/creators-products";

module {
  public type CreatorProfile = Types.CreatorProfile;
  public type Product        = Types.Product;
  public type AnalyticsEvent = Types.AnalyticsEvent;
  public type Order          = Types.Order;

  // --- Creator helpers ---

  public func newProfile(
    principal : Principal,
    input     : Types.CreatorProfileInput,
    now       : Types.Timestamp,
  ) : CreatorProfile {
    {
      principal    = principal;
      displayName  = input.displayName;
      bio          = input.bio;
      avatarUrl    = input.avatarUrl;
      socialLinks  = input.socialLinks;
      primaryColor = input.primaryColor;
      accentColor  = input.accentColor;
      fontPairing  = input.fontPairing;
      slug         = input.slug;
      createdAt    = now;
      updatedAt    = now;
    };
  };

  public func updateProfile(
    self  : CreatorProfile,
    input : Types.CreatorProfileInput,
    now   : Types.Timestamp,
  ) : CreatorProfile {
    {
      self with
      displayName  = input.displayName;
      bio          = input.bio;
      avatarUrl    = input.avatarUrl;
      socialLinks  = input.socialLinks;
      primaryColor = input.primaryColor;
      accentColor  = input.accentColor;
      fontPairing  = input.fontPairing;
      slug         = input.slug;
      updatedAt    = now;
    };
  };

  // --- Product helpers ---

  public func newProduct(
    id        : Types.ProductId,
    creatorId : Types.CreatorId,
    input     : Types.ProductInput,
    now       : Types.Timestamp,
  ) : Product {
    {
      id          = id;
      creatorId   = creatorId;
      productType = input.productType;
      title       = input.title;
      description = input.description;
      price       = input.price;
      imageUrl    = input.imageUrl;
      published   = input.published;
      viewCount   = 0;
      clickCount  = 0;
      createdAt   = now;
      updatedAt   = now;
    };
  };

  public func updateProduct(
    self  : Product,
    input : Types.ProductInput,
    now   : Types.Timestamp,
  ) : Product {
    {
      self with
      productType = input.productType;
      title       = input.title;
      description = input.description;
      price       = input.price;
      imageUrl    = input.imageUrl;
      published   = input.published;
      updatedAt   = now;
    };
  };

  // --- Analytics helpers ---

  // Returns nanoseconds cutoff for the given range relative to now.
  // Returns null for #all (no cutoff).
  func rangeCutoff(range : Types.TimeRange, now : Types.Timestamp) : ?Types.Timestamp {
    let day : Int = 86_400_000_000_000; // 1 day in nanoseconds
    switch range {
      case (#days7)  { ?(now - 7  * day) };
      case (#days30) { ?(now - 30 * day) };
      case (#all)    { null };
    };
  };

  public func filterByRange(
    events : List.List<AnalyticsEvent>,
    range  : Types.TimeRange,
    now    : Types.Timestamp,
  ) : List.List<AnalyticsEvent> {
    switch (rangeCutoff(range, now)) {
      case null    { events };
      case (?cutoff) {
        events.filter(func(e) { e.timestamp >= cutoff });
      };
    };
  };

  public func aggregateAnalytics(
    events   : List.List<AnalyticsEvent>,
    _products : List.List<Product>,
    orders   : List.List<Order>,
    range    : Types.TimeRange,
    now      : Types.Timestamp,
  ) : Types.AnalyticsSummary {
    let filtered = filterByRange(events, range, now);

    var totalViews  : Nat = 0;
    var totalClicks : Nat = 0;

    // Use a Map keyed by productId to accumulate per-product counts
    let viewsMap  = Map.empty<Types.ProductId, Nat>();
    let clicksMap = Map.empty<Types.ProductId, Nat>();

    filtered.forEach(func(e : AnalyticsEvent) {
      let pid = e.productId;
      switch (e.kind) {
        case (#view) {
          totalViews += 1;
          let prev = switch (viewsMap.get(pid)) { case (?v) v; case null 0 };
          viewsMap.add(pid, prev + 1);
        };
        case (#click) {
          totalClicks += 1;
          let prev = switch (clicksMap.get(pid)) { case (?v) v; case null 0 };
          clicksMap.add(pid, prev + 1);
        };
      };
    });

    // Compute total revenue from completed orders within range
    var totalRevenue : Nat = 0;
    switch (rangeCutoff(range, now)) {
      case null {
        orders.forEach(func(o : Order) {
          if (o.status == #completed) { totalRevenue += o.amount };
        });
      };
      case (?cutoff) {
        orders.forEach(func(o : Order) {
          if (o.status == #completed and o.createdAt >= cutoff) {
            totalRevenue += o.amount;
          };
        });
      };
    };

    // Collect all product IDs that appear in either map
    let seenIds = Map.empty<Types.ProductId, Bool>();
    for ((pid, _) in viewsMap.entries()) { seenIds.add(pid, true) };
    for ((pid, _) in clicksMap.entries()) { seenIds.add(pid, true) };

    let byProduct = seenIds.keys().map(func(pid : Types.ProductId) : Types.ProductAnalytics {
      let v = switch (viewsMap.get(pid))  { case (?n) n; case null 0 };
      let c = switch (clicksMap.get(pid)) { case (?n) n; case null 0 };
      { productId = pid; totalViews = v; totalClicks = c };
    }).toArray();

    {
      totalViews;
      totalClicks;
      totalRevenue;
      byProduct;
    };
  };

  // --- Order helpers ---

  public func newOrder(
    id        : Types.OrderId,
    creatorId : Types.CreatorId,
    input     : Types.OrderInput,
    now       : Types.Timestamp,
  ) : Order {
    {
      id                    = id;
      productId             = input.productId;
      creatorId             = creatorId;
      buyerEmail            = input.buyerEmail;
      amount                = input.amount;
      currency              = input.currency;
      status                = #pending;
      stripePaymentIntentId = input.stripePaymentIntentId;
      createdAt             = now;
    };
  };

  public func setOrderStatus(
    self   : Order,
    status : Types.OrderStatus,
  ) : Order {
    { self with status };
  };
};
