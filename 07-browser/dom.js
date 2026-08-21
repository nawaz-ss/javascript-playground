// Browser-only example.
// Run this in a browser, not Node.js.

const title = document.querySelector("#title");

if (title) {
  title.textContent = "Updated";
  title.classList.add("active");
}
