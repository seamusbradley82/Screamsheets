// GitHub Pages serves the site under /Screamsheets/, so all internal
// URLs must be prefixed with the configured base.
export function url(path: string): string {
	const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
	if (path === '/') return `${base}/`;
	return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}
