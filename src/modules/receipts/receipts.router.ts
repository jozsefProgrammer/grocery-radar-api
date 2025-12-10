import { Router } from "express";

import { createReceipt, listReceipts } from "./receipts.controller";

export const receiptsRouter = Router();

// luego aquí se agrega el endpoint de upload de imagen.
receiptsRouter.post("/", createReceipt);
receiptsRouter.get("/", listReceipts);