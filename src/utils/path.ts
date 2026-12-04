/** Додає до внутрішнього шляху папку, в якій лежить сайт (base з astro.config) */
export const withBase = (path: string) => import.meta.env.BASE_URL.replace(/\/$/, '') + path;
