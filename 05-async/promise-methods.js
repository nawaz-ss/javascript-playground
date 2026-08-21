const delay = (value, ms, shouldReject = false) =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      shouldReject ? reject(new Error(value)) : resolve(value);
    }, ms);
  });

// Promise.all:
// waits for all; rejects when any rejects.
Promise.all([
  delay("A", 100),
  delay("B", 200)
]).then(console.log);

// Promise.allSettled:
// waits for all and reports each status.
Promise.allSettled([
  delay("A", 100),
  delay("B failed", 200, true)
]).then(console.log);

// Promise.race:
// first settled promise wins, success or failure.
Promise.race([
  delay("Fast", 100),
  delay("Slow", 500)
]).then(console.log);

// Promise.any:
// first fulfilled promise wins; rejects only if all reject.
Promise.any([
  delay("Failed", 100, true),
  delay("Success", 200)
]).then(console.log);
