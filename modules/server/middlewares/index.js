import dotenv from 'dotenv';
import path from 'path';
import sharpen from '../sharp/index.js';
import { logger } from '../logs/index.js';
dotenv.config();

/**
 * @description Middlewares pour la gestion des images, fichiers et erreurs
 *
 * @param {Express} app
 * @param {string} dirname
 */

const middlewares = function (app, dirname) {
	app.use(['/uploads', '/images'], (req, res, next) => {
		const imageRegex = /\.(jpg|jpeg|png|bmp|webp|avif)$/i;

		// req.path, pas req.url : req.url contient les paramètres (?width=…), qui empêchaient de
		// reconnaître l'extension et faisaient servir l'image d'origine sans redimensionnement.
		if (imageRegex.test(req.path)) {
			const { width, height } = req.query;

			// Image envoyée depuis l'admin, sans taille demandée : on sert le fichier tel qu'il a été
			// enregistré, avec la résolution et la qualité choisies dans l'admin.
			if (req.baseUrl === '/uploads' && !width && !height) {
				return next();
			}

			const racine = path
				.join(dirname, req.baseUrl.includes('images') ? 'static' : '', req.baseUrl)
				.replace('\\', '');
			let fullpath;
			try {
				fullpath = path.join(racine, decodeURIComponent(req.path));
			} catch {
				return next();
			}

			// Le chemin décodé ne doit pas sortir du dossier d'images (« %2e%2e/ »).
			if (!fullpath.startsWith(racine)) {
				return next();
			}

			sharpen({
				fullpath,
				width,
				height,
				callback: (err, data, info, format) => {
					if (err) {
						return next(err);
					}

					res.type(format).send(data);
				}
			});
		} else {
			next();
		}
	});

	const errorHandler = (error, request, response, next) => {
		if (!error) {
			next();
		}

		if (error instanceof Error) {
			logger.warn(error.stack, error.message, request.url);
		}
		const status = error.status || 400;
		response.status(status).send(error.message);
	};

	app.use(errorHandler);
};

export default middlewares;
