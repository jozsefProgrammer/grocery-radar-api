import { Request, Response, NextFunction } from "express";

import { AppError } from "../../errors/AppError";
import { CreateReceiptSchema } from "./receipts.types";
import { createReceiptFromUploadService } from "./receipts.service";

export async function createReceiptFromUpload(
    req: Request,
    res: Response,
    next: NextFunction,
) {
    try {
        const file = req.file;

        if (!file) {
            return next(new AppError("No file provided", 400));
        }

        // req.body viene como strings (form-data), pero Zod con coerce se encarga
        const parseResult = CreateReceiptSchema.safeParse(req.body);
        if (!parseResult.success) {
            return next(new AppError("Invalid body", 400, parseResult.error.issues));
        }

        const input = parseResult.data;

        const receipt = await createReceiptFromUploadService({
            ...input,
            filePath: file.path, // ruta que multer nos da
        });

        return res.status(201).json(receipt);
    } catch (err) {
        return next(err);
    }
}