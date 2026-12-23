import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  ApiError,
  getPaperRankings,
  submitStudentRanking,
} from './server/rankingsService.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  app.use(express.json({ limit: '100kb' }));

  app.get('/api/rankings', async (req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    try {
      const paper =
        typeof req.query.paper === 'string' ? req.query.paper : undefined;
      const email =
        typeof req.query.email === 'string' ? req.query.email : undefined;
      const data = await getPaperRankings(paper, email);
      res.status(200).json(data);
    } catch (err) {
      if (err instanceof ApiError) {
        res.status(err.status).json({ error: err.message });
        return;
      }
      console.error('GET /api/rankings error:', err);
      res.status(500).json({ error: 'Failed to load rankings.' });
    }
  });

  app.post('/api/rankings', async (req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    try {
      const data = await submitStudentRanking(req.body);
      res.status(200).json(data);
    } catch (err) {
      if (err instanceof ApiError) {
        res.status(err.status).json({ error: err.message });
        return;
      }
      console.error('POST /api/rankings error:', err);
      res.status(500).json({ error: 'Failed to save ranking.' });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('/{*splat}', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
