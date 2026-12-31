const LEGACY_HOST = 'tiniapps.runlumi.app';

/** Where a request to the old host belongs now, or null when it already came to runlumi.app. */
export function legacyRedirect(requestUrl: string): string | null {
  const { hostname, pathname, search } = new URL(requestUrl);
  if (hostname !== LEGACY_HOST) return null;
  const path =
    pathname === '/apps' || pathname.startsWith('/apps/') ? pathname : `/apps${pathname}`;
  return `https://runlumi.app${path}${search}`;
}
