import { Router } from "express";

import { searchProducts } from "./products.controller";

export const productsRouter = Router();

productsRouter.get("/", searchProducts);