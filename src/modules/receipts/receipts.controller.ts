import { Request, Response, NextFunction } from "express";

import { db } from "../../db/pool";
import { CreateReceiptSchema } from "./receipts.types";
import { AppError } from "../../errors/AppError";

// POST /api/receipts (versión simple sin imagen. Solo para probar DB)
export async function createReceipt(req: Request, res: Response, next: NextFunction) {
    const parseResult = CreateReceiptSchema.safeParse(req.body);
    if (!parseResult.success) {
        // Aquí usamos AppError con status code 400 y detalles de Zod
        return next(new AppError("Invalid body", 400, parseResult.error.issues));
    }

    const { purchaseDate, storeId, totalAmount } = parseResult.data;

    try {
        const query = `
            INSERT INTO grocery.receipts (user_id, store_id, purchase_date, total_amount, currency)
            VALUES (NULL, $1, $2, $3, 'CRC')
            RETURNING id;
        `;

        const values = [
            storeId ?? null,
            purchaseDate ?? null,
            totalAmount ?? null,
        ];

        const result = await db.query<{id: number}>(query, values);

        res.status(201).json({ id: result.rows[0].id });
    } catch (err) {
        return next(err);
    }
}

export async function listReceipts(_req: Request, res: Response, next: NextFunction) {
    try {
        const result = await db.query(
            `
                SELECT id, purchase_date, total_amount, currency, created_at
                FROM grocery.receipts
                ORDER BY created_at DESC
                LIMIT 50;
            `
        );

        res.json(result.rows);
    } catch (err) {
        return next(err)
    }
}