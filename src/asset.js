// Prefixes a public file path with the site's base path.
// Needed because on GitHub Pages the site lives in /<repo-name>/ and on Vercel at the root.
export const asset = (p) => import.meta.env.BASE_URL + p.replace(/^\//, '')
