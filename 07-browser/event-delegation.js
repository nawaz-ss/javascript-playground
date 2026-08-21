// Event delegation uses bubbling to handle events
// from many children using one parent listener.

// Browser-only example.

const list = document.querySelector("#list");

list?.addEventListener("click", event => {
  const item = event.target.closest("li");

  if (!item) return;

  console.log("Clicked:", item.textContent);
});

// Useful for dynamic lists because newly-added <li> elements
// do not need individual event listeners.
