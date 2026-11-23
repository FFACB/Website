import type { RequestHandler } from './$types';
import { SITE_URL } from '$lib/seo';

export const prerender = false;

export const GET: RequestHandler = () => {
	const contenu = [
		'User-agent: *',
		'Disallow: /admin',
		'Disallow: /api',
		'',
		`Sitemap: ${SITE_URL}/sitemap.xml`,
		''
	].join('\n');

	return new Response(contenu, {
		headers: {
			'Content-Type': 'text/plain; charset=utf-8',
			'Cache-Control': 'public, max-age=3600'
		}
	});
};
