import Array "mo:core/Array";
import Time "mo:core/Time";
import Order "mo:core/Order";
import Map "mo:core/Map";
import Text "mo:core/Text";
import Int "mo:core/Int";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Storage "blob-storage/Storage";
import MixinStorage "blob-storage/Mixin";
import AccessControl "authorization/access-control";
import MixinAuthorization "authorization/MixinAuthorization";

actor {
  // Initialize the access control system
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  include MixinStorage();

  type Post = {
    id : Text;
    content : Text;
    timestamp : Time.Time;
    media : [Storage.ExternalBlob];
  };

  module Post {
    public func compare(a : Post, b : Post) : Order.Order {
      Int.compare(b.timestamp, a.timestamp);
    };
  };

  // Post storage limited to 1000 entries
  let feed = Map.empty<Text, Post>();
  var postsCount = 0;
  let maxPosts = 1000;

  func addPostInternal(post : Post) {
    // Maintain FIFO behavior
    let entryToRemove = feed.maxEntry();
    feed.add(post.id, post);

    // Remove the oldest post if we exceed the limit
    postsCount += 1;
    if (postsCount > maxPosts) {
      switch (entryToRemove) {
        case (null) {
          // This should never happen since the current size went over 1000 due to this insert
        };
        case (?post) {
          feed.remove(post.0); // Remove the oldest
          postsCount -= 1;
        };
      };
    };
  };

  public shared ({ caller }) func createPost(content : Text, media : [Storage.ExternalBlob]) : async Text {
    // Only admins (owner) can create posts
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only the owner can create posts");
    };

    let post : Post = {
      id = Time.now().toText();
      content;
      timestamp = Time.now();
      media;
    };
    addPostInternal(post);
    post.id;
  };

  public query ({ caller }) func getFeed() : async [Post] {
    // Publicly readable – no authorization check needed
    feed.values().toArray().sort();
  };

  // User profile management
  public type UserProfile = {
    name : Text;
  };

  let userProfiles = Map.empty<Principal, UserProfile>();

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };
};
