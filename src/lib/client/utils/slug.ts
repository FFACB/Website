const LONGUEUR_MAX = 80;

/**
 * @example slugifier("L'été des Artisans : édition 2026") // 'l-ete-des-artisans-edition-2026'
 *
 * @description Transforme un texte en adresse lisible : sans accents, en minuscules, avec des tirets.
 * Coupe à 80 caractères sans couper un mot.
 *
 * @param texte {string}
 * @returns {string} Chaîne vide si le texte ne contient ni lettre ni chiffre
 */
export function slugifier(texte: string): string {
	const slug = texte
		.toLowerCase()
		.replace(/œ/g, 'oe')
		.replace(/æ/g, 'ae')
		.normalize('NFD')
		.replace(/[\u0300-\u036f]/g, '')
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-|-$/g, '');

	if (slug.length <= LONGUEUR_MAX) return slug;

	const coupe = slug.lastIndexOf('-', LONGUEUR_MAX);
	return slug.slice(0, coupe > 0 ? coupe : LONGUEUR_MAX);
}

/**
 * @example urlActualite({ id: '8df5…', slug: 'artisans-du-batiment' }) // '/actualites/artisans-du-batiment'
 *
 * @description Adresse publique d'une actualité (son identifiant si elle n'a pas encore d'adresse lisible)
 *
 * @param actualite {{ id: string; slug?: string | null }}
 * @returns {string}
 */
export function urlActualite(actualite: { id: string; slug?: string | null }): string {
	return `/actualites/${actualite.slug ?? actualite.id}`;
}
