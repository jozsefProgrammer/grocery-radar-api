import path from "path";
import express from "express";
import cors from "cors";

import { env } from "./config/env";
import { logger } from "./config/logger";
import { router } from "./routes";
import { AppError } from "./errors/AppError";

export function createApp() {
    const app = express();

    // Middlewares base
    app.use(cors());
    app.use(express.json({limit: "10mb"})); // body JSON
    app.use(express.urlencoded({ extended: true }));

    // Archivos estáticos (para ver imágenes subidas en /files/...)
    const uploadsPath = path.join(process.cwd(), "uploads");
    app.use("/files", express.static(uploadsPath));

    // rutas principales
    app.use("/api", router);

    // 404
    app.use((_req, res) => {
        res.status(404).json({ message: "Not found" });
    });

    // Manejo básico de errores
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    app.use((err: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
        if (err instanceof AppError) {
            logger.error(`AppError: ${err.message}`,  {
                statusCode: err.statusCode,
                details: err.details,
            });

            return res.status(err.statusCode).json({
                message: err.message,
                // Solo incluimos details si existen (util para validaciones)
                ...(err.details ? { details: err.details } : {}),
            });
        }

        logger.error("Unhandled error", err);
        return res.status(500).json({ message: "Internal server error" });
    });

    logger.info(`App initialized in ${env.nodeEnv} mode`);

    return app;
}