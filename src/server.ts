import { createApp } from "./app";
import { env } from "./config/env";
import { logger } from "./config/logger";
import { db } from "./db/pool";

async function start() {
    try {
        // probar la conexión a DB al arrancar
        await db.query("SELECT 1");
        logger.info("Database connection check OK");

        const app = createApp();

        app.listen(env.port, () => {
            logger.info(`Server listening on http://localhost:${env.port}`);
        });
    } catch (err) {
        logger.error("Failed to start server", err);
        process.exit(1);
    }
}

void start();