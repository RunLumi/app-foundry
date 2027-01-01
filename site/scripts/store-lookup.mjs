// Finds our apps in the public App Store lookup by bundle ID. Every app has a bundle ID from its first day, while the
// App Store ID reaches eas.json only when somebody adds it, so a lookup by App Store ID misses apps that are on sale.

/** The lookup address for every app in the catalog. */
export const lookupUrl = (catalog) => {
  const ids = catalog.map((app) => encodeURIComponent(app.bundleId)).join(',');
  return `https://itunes.apple.com/lookup?country=us&entity=software&limit=200&bundleId=${ids}`;
};

/** The lookup's result for one app, or undefined when it is not on sale. */
export const resultFor = (app, results) => results.find((r) => r.bundleId === app.bundleId);
