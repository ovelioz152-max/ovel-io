module {
  public type Timestamp = Int;
  public type ProductId = Nat;
  public type OrderId = Nat;
  public type CreatorId = Principal;

  public type Counters = {
    var nextProductId : Nat;
    var nextOrderId   : Nat;
  };

  /// Mutable Stripe configuration record — passed as a mixin parameter so
  /// setStripeConfiguration() can mutate it without needing a `var` canister field.
  public type StripeConfig = {
    var secretKey        : Text;
    var allowedCountries : [Text];
    var configured       : Bool;
  };
};
