export function getPublicOrigin() {
  if (process.env.VERCEL_ENV !== "production") return undefined;
  const configured = process.env.PORTFOLIO_SITE_URL;
  if (!configured) return undefined;
  const url = new URL(configured);
  if (url.protocol !== "https:" || url.pathname !== "/" || url.search || url.hash || url.username || url.password) {
    throw new Error("PORTFOLIO_SITE_URL must be an HTTPS origin.");
  }
  return url.origin;
}
