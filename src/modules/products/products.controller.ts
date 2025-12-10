import { Request, Response, NextFunction } from "express";
import { searchProductsService } from "./products.service";

// GET /api/products?search=leche
export async function searchProducts(req: Request, res: Response, next: NextFunction) {
    const search = req.query.search as string | undefined;

    try {
        const products = await searchProductsService(search);
        res.json(products);
    } catch (err) {
        return next(err);
    }
}