import app from './app';
import env from './config/env';
import { sequelize } from './models';
import { autoSeed } from './bootstrap/autoSeed';

async function start() {
  try {
    await sequelize.sync();
    await autoSeed();
  } catch (_) {
  }
  const server = app.listen(env.port);
  return server;
}

start();

export {};
