/** Resolve a public asset path relative to the deploy base (works on GitHub Pages subpaths). */
export const asset = (p) => `${import.meta.env.BASE_URL}${p.replace(/^\/+/, "")}`;
