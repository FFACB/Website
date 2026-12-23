import { slugifier } from '$lib/client/utils/slug';
import { logger } from '$lib/server/logs';
import { prisma } from '$lib/server/prisma';

/**
 * @description Renvoie l'adresse demandée, suffixée (-2, -3…) si une autre actualité l'utilise déjà
 *
 * @param texte {string} Adresse saisie ou titre de l'actualité
 * @param id {string | undefined} Actualité concernée, ignorée dans la recherche de doublon
 * @returns {Promise<string>}
 */
export async function slugDisponible(texte: string, id?: string): Promise<string> {
	const base = slugifier(texte) || 'actualite';

	let slug = base;
	for (let numero = 2; ; numero++) {
		const existante = await prisma.actualite.findUnique({ where: { slug }, select: { id: true } });
		if (existante == null || existante.id === id) return slug;
		slug = `${base}-${numero}`;
	}
}

/**
 * @description Donne une adresse aux actualités qui n'en ont pas, sans toucher aux autres.
 * Une erreur n'empêche pas le site de démarrer : l'actualité reste accessible par son identifiant.
 *
 * @returns {Promise<void>}
 */
export async function completerSlugs(): Promise<void> {
	try {
		const actualites = await prisma.actualite.findMany({
			where: { slug: null },
			select: { id: true, titre: true },
			orderBy: { createdAt: 'asc' }
		});

		for (const { id, titre } of actualites) {
			await prisma.actualite.update({
				where: { id },
				data: { slug: await slugDisponible(titre, id) }
			});
		}
	} catch (err) {
		logger.error(err, 'Adresses des actualités non complétées');
	}
}
