import express, { Request, Response } from 'express';
import sequelize from './db/sequelize';
import routes from './routes';

const app = express();

app.use(express.json());

app.use(routes);

app.get('/health', async (_req: Request, res: Response) => {
  try {
    await sequelize.authenticate();
    return res.status(200).json({ ok: true, db: 'up' });
  } catch (err) {
    return res.status(503).json({ ok: false, db: 'down' });
  }
});

export default app;
