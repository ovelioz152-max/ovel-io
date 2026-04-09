import List    "mo:core/List";
import Map     "mo:core/Map";
import Time    "mo:core/Time";
import Runtime "mo:core/Runtime";
import Stripe  "mo:caffeineai-stripe/stripe";
import OutCall "mo:caffeineai-http-outcalls/outcall";
import Common  "types/common";
import Types   "types/creators-products";
import CPMixin "mixins/creators-products-api";

actor {
  // Creator profiles keyed by principal
  let profiles        : Map.Map<Principal, Types.CreatorProfile> = Map.empty();
  // Slug → principal lookup for public storefront URLs
  let slugIndex       : Map.Map<Text, Principal>                 = Map.empty();
  // All products across all creators
  let products        : List.List<Types.Product>                 = List.empty();
  // Raw analytics events
  let analyticsEvents : List.List<Types.AnalyticsEvent>          = List.empty();
  // Orders
  let orders          : List.List<Types.Order>                   = List.empty();
  // Auto-increment counters (mutable, wrapped in record for mixin injection)
  let counters        : Common.Counters = { var nextProductId = 0; var nextOrderId = 0 };
  // Stripe configuration (mutable fields wrapped in record)
  let stripeConfig    : Common.StripeConfig = {
    var secretKey        = "";
    var allowedCountries = [];
    var configured       = false;
  };

  include CPMixin(
    profiles,
    slugIndex,
    products,
    analyticsEvents,
    orders,
    counters,
    stripeConfig,
  );

  // --- Stripe ---

  public shared ({ caller }) func setStripeConfiguration(
    config : Stripe.StripeConfiguration,
  ) : async () {
    stripeConfig.secretKey        := config.secretKey;
    stripeConfig.allowedCountries := config.allowedCountries;
    stripeConfig.configured       := true;
  };

  public query func isStripeConfigured() : async Bool {
    stripeConfig.configured;
  };

  public func getStripeSessionStatus(sessionId : Text) : async Stripe.StripeSessionStatus {
    if (not stripeConfig.configured) {
      Runtime.trap("Stripe not configured");
    };
    let config : Stripe.StripeConfiguration = {
      secretKey        = stripeConfig.secretKey;
      allowedCountries = stripeConfig.allowedCountries;
    };
    await Stripe.getSessionStatus(config, sessionId, transform);
  };

  public shared ({ caller }) func createCheckoutSession(
    productId  : Types.ProductId,
    buyerEmail : Text,
    successUrl : Text,
    cancelUrl  : Text,
  ) : async Text {
    if (not stripeConfig.configured) {
      Runtime.trap("Stripe not configured");
    };
    let product = switch (products.find(func(p : Types.Product) : Bool = p.id == productId)) {
      case (?p) { p };
      case null { Runtime.trap("Product not found") };
    };
    let config : Stripe.StripeConfiguration = {
      secretKey        = stripeConfig.secretKey;
      allowedCountries = stripeConfig.allowedCountries;
    };
    let items : [Stripe.ShoppingItem] = [{
      currency           = "usd";
      productName        = product.title;
      productDescription = product.description;
      priceInCents       = product.price;
      quantity           = 1;
    }];
    let sessionJson = await Stripe.createCheckoutSession(
      config, caller, items, successUrl, cancelUrl, transform,
    );
    // Record a pending order
    let orderId = counters.nextOrderId;
    counters.nextOrderId += 1;
    let now = Time.now();
    let order : Types.Order = {
      id                    = orderId;
      productId             = productId;
      creatorId             = product.creatorId;
      buyerEmail            = buyerEmail;
      amount                = product.price;
      currency              = "usd";
      status                = #pending;
      stripePaymentIntentId = "";
      createdAt             = now;
    };
    orders.add(order);
    sessionJson;
  };

  // --- HTTP transform (required by Stripe outcall) ---

  public query func transform(
    input : OutCall.TransformationInput,
  ) : async OutCall.TransformationOutput {
    OutCall.transform(input);
  };
};
