console.log("Start");

setTimeout(() => {
  console.log("Timeout");
}, 0);

Promise.resolve().then(() => {
  console.log("Promise");
});

queueMicrotask(() => {
  console.log("Microtask");
});

console.log("End");

/*
Output:
Start
End
Promise
Microtask
Timeout

General model:
1. Run synchronous code.
2. Empty the microtask queue.
3. Run a macrotask such as setTimeout.
4. Empty newly-created microtasks.
5. Continue.

Promise callbacks are microtasks.
setTimeout/setInterval callbacks are macrotasks.
*/
