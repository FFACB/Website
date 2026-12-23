import type { PageServerLoad } from './$types';
import { prisma } from '$lib/server/prisma';
import { urlActualite } from '$lib/client/utils/slug';
import { error, redirect } from '@sveltejs/kit';

export const prerender = false;

export const load: PageServerLoad = async ({ params }) => {
	const { slug } = params;

	let actualite = await prisma.actualite.findUnique({ where: { slug } });

	if (actualite == null) {
		// Anciennes adresses, qui contenaient l'identifiant de l'actualité.
		actualite = await prisma.actualite.findUnique({ where: { id: slug } });

		if (actualite == null) {
			error(404, 'Actualité introuvable');
		}

		if (actualite.slug != null) {
			redirect(301, urlActualite(actualite));
		}
	}

	const pictureAsset = await prisma.pictureAsset.findUnique({
		where: {
			id: actualite.pictureAssetId_Principale
		}
	});

	return { actualite, pictureAsset };
};
