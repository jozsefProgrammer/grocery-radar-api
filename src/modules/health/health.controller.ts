import { Request, Response } from "express";

import { env } from "../../config/env";

export function getHealth(_req: Request, res: Response) {
    res.json({
        status: "ok",
        env: env.nodeEnv,
        timestamp: new Date().toISOString,
    });
}