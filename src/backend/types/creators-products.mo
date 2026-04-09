import Common "common";

module {
  public type Timestamp = Common.Timestamp;
  public type ProductId = Common.ProductId;
  public type OrderId = Common.OrderId;
  public type CreatorId = Common.CreatorId;

  // --- Creator Profile ---

  public type SocialLinks = {
    twitter   : ?Text;
    instagram : ?Text;
    linkedin  : ?Text;
    tiktok    : ?Text;
    youtube   : ?Text;
  };

  public type CreatorProfile = {
    principal    : Principal;
    displayName  : Text;
    bio          : Text;
    avatarUrl    : Text;
    socialLinks  : SocialLinks;
    primaryColor : Text;
    accentColor  : Text;
    fontPairing  : Text;
    slug         : Text;
    createdAt    : Timestamp;
    updatedAt    : Timestamp;
  };

  public type CreatorProfileInput = {
    displayName  : Text;
    bio          : Text;
    avatarUrl    : Text;
    socialLinks  : SocialLinks;
    primaryColor : Text;
    accentColor  : Text;
    fontPairing  : Text;
    slug         : Text;
  };

  // --- Product Types ---

  public type FileMetadata = {
    name : Text;
    size : Nat;
    url  : Text;
  };

  public type ProductType = {
    #DigitalDownload : { fileMetadata : FileMetadata };
    #Course         : { duration : Nat; moduleCount : Nat };
    #Booking        : {
      sessionDuration    : { #min15; #min30; #min60 };
      calendarServiceName : Text;
    };
    #Subscription : {
      billingInterval  : { #monthly; #yearly };
      stripeProductId  : Text;
    };
  };

  public type Product = {
    id          : ProductId;
    creatorId   : CreatorId;
    productType : ProductType;
    title       : Text;
    description : Text;
    price       : Nat;        // in cents
    imageUrl    : Text;
    published   : Bool;
    viewCount   : Nat;
    clickCount  : Nat;
    createdAt   : Timestamp;
    updatedAt   : Timestamp;
  };

  public type ProductInput = {
    productType : ProductType;
    title       : Text;
    description : Text;
    price       : Nat;
    imageUrl    : Text;
    published   : Bool;
  };

  // --- Analytics ---

  public type EventKind = { #view; #click };

  public type AnalyticsEvent = {
    productId : ProductId;
    kind      : EventKind;
    timestamp : Timestamp;
  };

  public type TimeRange = { #days7; #days30; #all };

  public type ProductAnalytics = {
    productId    : ProductId;
    totalViews   : Nat;
    totalClicks  : Nat;
  };

  public type AnalyticsSummary = {
    totalViews    : Nat;
    totalClicks   : Nat;
    totalRevenue  : Nat;
    byProduct     : [ProductAnalytics];
  };

  // --- Orders ---

  public type OrderStatus = { #pending; #completed; #failed };

  public type Order = {
    id                    : OrderId;
    productId             : ProductId;
    creatorId             : CreatorId;
    buyerEmail            : Text;
    amount                : Nat;        // in cents
    currency              : Text;
    status                : OrderStatus;
    stripePaymentIntentId : Text;
    createdAt             : Timestamp;
  };

  public type OrderInput = {
    productId             : ProductId;
    buyerEmail            : Text;
    amount                : Nat;
    currency              : Text;
    stripePaymentIntentId : Text;
  };
};
