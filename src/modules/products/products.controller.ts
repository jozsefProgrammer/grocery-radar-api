import { Request, Response, NextFunction } from "express";

import { db } from "../../db/pool";

// GET /api/products?search=leche
export async function searchProducts(req: Request, res: Response, next: NextFunction) {
    const search = (req.query.search as string | undefined) ?? "";

    try {
        const result = await db.query(
            `
                SELECT id, normalized_name, brand, category, subcategory
                FROM grocery.products
                WHERE ($1 = '' OR normalized_name ILIKE '%' || $1 || '%')
                ORDER BY normalized_name
                LIMIT 50;
            `,
            [search],
        );

        res.json(result.rows);
    } catch (err) {
        return next(err);
    }
}