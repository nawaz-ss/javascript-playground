function fetchData(callback) {
  setTimeout(() => {
    callback("Data received");
  }, 500);
}

fetchData(data => {
  console.log(data);
});

// Callback Hell happens when asynchronous callbacks
// become deeply nested and difficult to maintain.
