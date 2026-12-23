/**
 * @example vignette('/uploads/assets/full/100/photo.webp') // '/uploads/assets/full/100/photo.webp?width=800&height=600'
 *
 * @description Version réduite d'une image envoyée depuis l'admin, pour les cartes, logos, listes et articles.
 * Sans ces paramètres, l'image est servie dans la résolution et la qualité choisies dans l'admin.
 *
 * @param path {T}
 * @param largeur {number} Largeur maximale en pixels
 * @param hauteur {number} Hauteur maximale en pixels
 * @returns {T | string}
 */
export function vignette<T extends string | null | undefined>(
	path: T,
	largeur = 800,
	hauteur = 600
): T | string {
	return path ? `${path}?width=${largeur}&height=${hauteur}` : path;
}
