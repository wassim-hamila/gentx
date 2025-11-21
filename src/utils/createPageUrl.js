export function createPageUrl(name = "", id) {
  const slug = String(name).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  return `/product/${id}-${slug}`;
}
export default createPageUrl;
