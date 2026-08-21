// Debounce: execute after calls stop for `delay`.
function debounce(fn, delay) {
  let timer;

  return function (...args) {
    clearTimeout(timer);

    timer = setTimeout(() => {
      fn.apply(this, args);
    }, delay);
  };
}

// Throttle: execute at most once per interval.
function throttle(fn, delay) {
  let waiting = false;

  return function (...args) {
    if (waiting) return;

    fn.apply(this, args);
    waiting = true;

    setTimeout(() => {
      waiting = false;
    }, delay);
  };
}

const log = value => console.log(value);

const debouncedLog = debounce(log, 300);
const throttledLog = throttle(log, 300);

debouncedLog("debounced");
throttledLog("throttled");
