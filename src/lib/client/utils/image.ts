/**
 * @example vignette('/uploads/assets/full/100/photo.webp') // '/uploads/assets/full/100/photo.webp?width=800&height=600'
 *
 * @description Version réduite d'une image envoyée depuis l'admin, pour les cartes, logos et listes.
 * Sans ces paramètres, l'image est servie dans la résolution et la qualité choisies dans l'admin.
 *
 * @param path {T}
 * @returns {T | string}
 */
export function vignette<T extends string | null | undefined>(path: T): T | string {
	return path ? `${path}?width=800&height=600` : path;
}
