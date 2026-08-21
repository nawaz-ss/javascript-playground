// Browser-only example.

localStorage.setItem("theme", "dark");
console.log(localStorage.getItem("theme"));

sessionStorage.setItem("sessionId", "123");
console.log(sessionStorage.getItem("sessionId"));

/*
localStorage:
- persists across browser sessions
- same-origin storage

sessionStorage:
- generally lasts for the page session/tab
- cleared when the tab/window session ends

Do not store sensitive authentication secrets casually in Web Storage.
