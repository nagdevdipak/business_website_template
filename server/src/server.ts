import { createApp } from './app.js';
import { connectDatabase, disconnectDatabase } from './config/db.js';
import { env } from './config/env.js';

async function start() {
  try {
    await connectDatabase(env.MONGODB_URI);
    console.log(`[db] Connected to MongoDB`);
  } catch (err) {
    console.warn(
      '[db] Could not connect to MongoDB at startup. Starting API in degraded mode:',
      err instanceof Error ? err.message : err,
    );
  }

  const app = createApp();
  const server = app.listen(env.PORT, () => {
    console.log(`[api] Listening on http://localhost:${env.PORT}/api/v1`);
  });

  // Mitigate slow-client / Slowloris DoS attacks.
  server.requestTimeout = 30_000;
  server.headersTimeout = 15_000;
  server.keepAliveTimeout = 65_000;

  let shuttingDown = false;
  const shutdown = async () => {
    if (shuttingDown) return;
    shuttingDown = true;

    const forceTimer = setTimeout(() => {
      console.error('[api] Forced shutdown after timeout');
      process.exit(1);
    }, 10_000);
    forceTimer.unref();

    server.close(async () => {
      await disconnectDatabase();
      clearTimeout(forceTimer);
      process.exit(0);
    });
  };

  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}

void start();
