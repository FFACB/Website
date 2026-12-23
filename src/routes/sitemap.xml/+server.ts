import type { RequestHandler } from './$types';
import { prisma } from '$lib/server/prisma';
import { SITE_URL } from '$lib/seo';
import { urlActualite } from '$lib/client/utils/slug';

export const prerender = false;

// Pages publiques fixes du site, dans l'ordre de leur importance.
const PAGES = [
	'/',
	'/federation',
	'/professionnels',
	'/particuliers',
	'/cooperatives',
	'/actualites',
	'/contact',
	'/mentions',
	'/cookies'
];

function echapper(texte: string): string {
	return texte
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;')
		.replace(/'/g, '&apos;');
}

function entree(chemin: string, dateModification?: Date): string {
	const lastmod =
		dateModification != null
			? `\n\t\t<lastmod>${dateModification.toISOString().slice(0, 10)}</lastmod>`
			: '';
	return `\t<url>\n\t\t<loc>${echapper(SITE_URL + chemin)}</loc>${lastmod}\n\t</url>`;
}

export const GET: RequestHandler = async () => {
	const actualites = await prisma.actualite.findMany({
		select: { id: true, slug: true, createdAt: true },
		orderBy: { createdAt: 'desc' }
	});

	const entrees = [
		...PAGES.map((chemin) => entree(chemin)),
		...actualites.map((actualite) => entree(urlActualite(actualite), actualite.createdAt))
	];

	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entrees.join('\n')}
</urlset>
`;

	return new Response(xml, {
		headers: {
			'Content-Type': 'application/xml; charset=utf-8',
			'Cache-Control': 'public, max-age=3600'
		}
	});
};
