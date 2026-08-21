// Browser-only example.

const button = document.querySelector("#button");

button?.addEventListener("click", event => {
  console.log("Clicked", event.target);
});
