import Common "common";

module {
  public type Timestamp  = Common.Timestamp;
  public type ProductId  = Common.ProductId;
  public type CreatorId  = Common.CreatorId;

  // --- Collections ---

  public type CollectionId = Nat;

  public type Collection = {
    id            : CollectionId;
    creatorId     : CreatorId;
    name          : Text;
    description   : Text;
    productIds    : [ProductId];
    featuredImage : ?Text;
    isFeatured    : Bool;
    sortOrder     : Nat;
    createdAt     : Timestamp;
    updatedAt     : Timestamp;
  };

  public type CollectionInput = {
    name          : Text;
    description   : Text;
    productIds    : [ProductId];
    featuredImage : ?Text;
    isFeatured    : Bool;
    sortOrder     : Nat;
  };

  // --- Referrals ---

  public type ReferralLink = {
    code      : Text;        // unique referral code
    creatorId : CreatorId;
    createdAt : Timestamp;
  };

  public type ReferralStats = {
    code        : Text;
    clicks      : Nat;
    conversions : Nat;
  };

  // --- Social Sharing ---

  public type SocialShareEvent = {
    productId : ProductId;
    platform  : Text;
    timestamp : Timestamp;
  };

  public type SocialShareCount = {
    platform : Text;
    count    : Nat;
  };

  // --- Extended Analytics ---

  public type ExtendedAnalyticsSummary = {
    totalViews           : Nat;
    totalClicks          : Nat;
    totalRevenue         : Nat;
    referralClicks       : Nat;
    referralConversions  : Nat;
    socialShares         : [SocialShareCount];
  };

  // --- Counters extension ---

  public type CollectionCounters = {
    var nextCollectionId : Nat;
  };
};
