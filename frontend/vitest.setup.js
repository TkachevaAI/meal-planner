const jsdomWindow = globalThis.jsdom?.window;

if (jsdomWindow) {
  for (const key of ['localStorage', 'sessionStorage']) {
    const storage = jsdomWindow[key];
    if (storage) {
      Object.defineProperty(globalThis, key, {
        configurable: true,
        enumerable: true,
        get: () => storage
      });
    }
  }
}