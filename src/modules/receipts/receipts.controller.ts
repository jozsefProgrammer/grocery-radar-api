import { Request, Response, NextFunction } from "express";

import { CreateReceiptSchema } from "./receipts.types";
import { AppError } from "../../errors/AppError";
import { createReceiptService, listReceiptsService } from "./receipts.service";

// POST /api/receipts (versión simple sin imagen. Solo para probar DB)
export async function createReceipt(req: Request, res: Response, next: NextFunction) {
    const parseResult = CreateReceiptSchema.safeParse(req.body);
    if (!parseResult.success) {
        // Aquí usamos AppError con status code 400 y detalles de Zod
        return next(new AppError("Invalid body", 400, parseResult.error.issues));
    }

    try {
        const receipt = await createReceiptService(parseResult.data);
        res.status(201).json(receipt);
    } catch (err) {
        return next(err);
    }
}

export async function listReceipts(_req: Request, res: Response, next: NextFunction) {
    try {
        const receipts = await listReceiptsService();
        res.json(receipts);
    } catch (err) {
        return next(err)
    }
}