// Browser-only example.

const parent = document.querySelector("#parent");
const child = document.querySelector("#child");

parent?.addEventListener("click", () => {
  console.log("Parent bubbling");
});

child?.addEventListener("click", () => {
  console.log("Child");
});

parent?.addEventListener(
  "click",
  () => console.log("Parent capturing"),
  true
);

/*
Event flow:
Capturing: window -> document -> parent -> child
Target: child
Bubbling: child -> parent -> document -> window

`true` enables capture phase.
Default is bubbling phase.
*/
