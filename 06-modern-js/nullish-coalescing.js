const a = null;
const b = undefined;
const c = 0;
const d = "";

console.log(a ?? "default"); // default
console.log(b ?? "default"); // default

// Unlike ||, ?? does NOT replace valid falsy values such as 0 or "".
console.log(c ?? 10); // 0
console.log(d ?? "text"); // ""
