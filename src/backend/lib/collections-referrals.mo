import List    "mo:core/List";
import Map     "mo:core/Map";
import Runtime "mo:core/Runtime";
import Time    "mo:core/Time";
import Types   "../types/collections-referrals";

module {

  // ─── Collections ────────────────────────────────────────────────────────────

  public func newCollection(
    id    : Types.CollectionId,
    creator : Types.CreatorId,
    input : Types.CollectionInput,
  ) : Types.Collection {
    Runtime.trap("not implemented");
  };

  public func updateCollection(
    existing : Types.Collection,
    input    : Types.CollectionInput,
  ) : Types.Collection {
    Runtime.trap("not implemented");
  };

  public func listByCreator(
    collections : List.List<Types.Collection>,
    creatorId   : Types.CreatorId,
  ) : [Types.Collection] {
    Runtime.trap("not implemented");
  };

  public func reorder(
    collections : List.List<Types.Collection>,
    orderedIds  : [Types.CollectionId],
  ) : () {
    Runtime.trap("not implemented");
  };

  public func setFeatured(
    collections  : List.List<Types.Collection>,
    collectionId : Types.CollectionId,
    creatorId    : Types.CreatorId,
  ) : () {
    Runtime.trap("not implemented");
  };

  // ─── Referrals ───────────────────────────────────────────────────────────────

  public func generateCode(creatorId : Types.CreatorId) : Text {
    Runtime.trap("not implemented");
  };

  public func recordReferralClick(
    referralStats : Map.Map<Text, Types.ReferralStats>,
    code          : Text,
  ) : () {
    Runtime.trap("not implemented");
  };

  public func recordReferralConversion(
    referralStats : Map.Map<Text, Types.ReferralStats>,
    code          : Text,
  ) : () {
    Runtime.trap("not implemented");
  };

  public func getReferralStats(
    referralLinks : Map.Map<Types.CreatorId, Types.ReferralLink>,
    referralStats : Map.Map<Text, Types.ReferralStats>,
    creatorId     : Types.CreatorId,
  ) : ?Types.ReferralStats {
    Runtime.trap("not implemented");
  };

  // ─── Social Sharing ──────────────────────────────────────────────────────────

  public func recordSocialShare(
    socialShares : List.List<Types.SocialShareEvent>,
    productId    : Types.ProductId,
    platform     : Text,
  ) : () {
    Runtime.trap("not implemented");
  };

  public func aggregateSocialShares(
    socialShares : List.List<Types.SocialShareEvent>,
    creatorId    : Types.CreatorId,
    productIds   : [Types.ProductId],
  ) : [Types.SocialShareCount] {
    Runtime.trap("not implemented");
  };
};
