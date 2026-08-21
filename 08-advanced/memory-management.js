// JavaScript uses garbage collection to reclaim unreachable objects.

let user = {
  name: "Nawaz"
};

user = null; // previous object may now become unreachable.

// Common memory leak sources in browser applications:
// - forgotten event listeners
// - uncleared setInterval/setTimeout
// - long-lived closures retaining large objects
// - subscriptions not cleaned up
// - global references

// In React, cleanup effects when registering timers/listeners/subscriptions.
