console.log("Start");

setTimeout(() => {
  console.log("Timeout");
}, 0);

let count = 0;

const intervalId = setInterval(() => {
  count++;
  console.log("Interval", count);

  if (count === 2) {
    clearInterval(intervalId);
  }
}, 0);

Promise.resolve().then(() => {
  console.log("Promise");
});

console.log("End");

/*
Typical output:
Start
End
Promise
Timeout
Interval 1
Interval 2

Important:
- setTimeout schedules one callback.
- setInterval schedules repeated callbacks.
- Both are macrotasks.
- Promise callbacks are microtasks and run before pending timer callbacks
  once the current synchronous work finishes.
*/
