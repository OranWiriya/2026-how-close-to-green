/**
 * Tiny one-shot gate that lets site-wide entrance/scroll animations wait until
 * the page loader's tree icon has finished expanding. The loader notifies once;
 * consumers either run immediately (if already done) or are queued until then.
 */
let done = false;
const listeners = new Set<() => void>();

export function notifyPageLoaderDone() {
  if (done) return;
  done = true;
  const queued = Array.from(listeners);
  listeners.clear();
  queued.forEach((listener) => listener());
}

export function onPageLoaderDone(listener: () => void) {
  if (done) {
    listener();
    return () => {};
  }
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
