export function debounce(fn, delayMs) {
  let timer = null;
  return function (...args) {
    if (timer) return;
    timer = setTimeout(() => {
      timer = null;
      fn(...args);
    }, delayMs);
  };
}
