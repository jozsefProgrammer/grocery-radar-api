import { Router } from "express";

import { healthRouter } from "../modules/health/health.router";
import { receiptsRouter } from "../modules/receipts/receipts.router";
import { productsRouter } from "../modules/products/products.router";

export const router = Router();

router.use("/health", healthRouter);

// Rutas de facturas
router.use("/receipts", receiptsRouter);

// Rutas de productos
router.use("/products", productsRouter);
