import express from 'express';
import { createServer } from 'http';
import { handler } from './build-node/handler.js';
import { log } from 'console';
import dotenv from 'dotenv';
import path from 'path';
import middlewares from './modules/server/middlewares/index.js';
import { saveLogs } from './modules/server/tasks/index.js';

dotenv.config();

const __filename = new URL(import.meta.url).pathname;
const __dirname = path.dirname(__filename);
const { PORT, PUBLIC_UPLOADS_FOLDER_NAME } = process.env;

const port = PORT | 3000;
const app = express();
const server = createServer(app);

app.all(/.*/, function (req, res, next) {
	var host = req.header('host');
	if (host.match(/^www\..*/i)) {
		next();
	} else {
		res.redirect(301, 'https://www.' + host + req.url);
	}
});

app.use((req, res, next) => {
	if (req.url.includes('index.php')) {
		return res.redirect(301, '/');
	}
	next();
});

middlewares(app, __dirname);

app.use(`/${PUBLIC_UPLOADS_FOLDER_NAME}`, express.static(PUBLIC_UPLOADS_FOLDER_NAME, { maxAge: '4h' }));
app.use(handler);

saveLogs();

server.listen(port, () => {
	log('listening on port', port);
});
