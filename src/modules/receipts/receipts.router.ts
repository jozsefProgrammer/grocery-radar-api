import path from "path";
import multer from "multer";
import fs from "fs";
import { Router } from "express";

import { createReceipt, listReceipts } from "./receipts.controller";
import { createReceiptFromUpload } from "./receipts.upload.controller";
import { runMockOcr } from "./receipts.mock.controller";
import { getReceiptItems } from "../receiptItems/receiptItems.controller";

export const receiptsRouter = Router();

// configuración de multer para guardar archivos localmente
const uploadDir = path.join(process.cwd(), "uploads", "receipts");

if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, {recursive: true});
}

const storage = multer.diskStorage({
    destination: (_req, _file, cb) => {
        cb(null, uploadDir);
    },
    filename: (_req, file, cb) => {
        const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
        const ext = path.extname(file.originalname);
        cb(null, `${uniqueSuffix}${ext}`);
    },
});

const upload = multer({ storage });

// luego aquí se agrega el endpoint de upload de imagen.
receiptsRouter.post("/", createReceipt);
receiptsRouter.get("/", listReceipts);

// subir factura como imagen
// Espera form-data con:
// - file: archivo de la factura
// - purchaseDate (opcional, YYYY-MM-DD)
// - storeId (opcional)
// - totalAmount (opcional)

receiptsRouter.post(
    "/upload",
    upload.single("file"), // el campo debe llamarse file
    createReceiptFromUpload,
);

receiptsRouter.get("/:id/items", getReceiptItems);

receiptsRouter.post("/:id/mock-ocr", runMockOcr);
