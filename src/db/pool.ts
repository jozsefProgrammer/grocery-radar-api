import pg from "pg";
import { Pool } from "pg";
import { env } from "../config/env";
import { logger } from "../config/logger";

// Evita que los DATE se conviertan a objetos Date con timezone
pg.types.setTypeParser(pg.types.builtins.DATE, (value: string) => value);

export const db = new Pool({
    host: env.db.host,
    port: env.db.port,
    user: env.db.user,
    password: env.db.password,
    database: env.db.database,
});

db.on("connect", () => {
    logger.info("Connected to PostgreSQL");
});

db.on("error", (err: unknown) => {
    logger.error("PostgreSQL Client error", err);
});