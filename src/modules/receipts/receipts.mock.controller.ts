import { Request, Response, NextFunction } from "express";
import { AppError } from "../../errors/AppError";
import { runMockOcrService } from "./receipts.service";

export async function runMockOcr(req: Request, res: Response, next: NextFunction) {
    try {
        const idParam = req.params.id;
        const receiptId = Number(idParam);

        if (!Number.isInteger(receiptId) || receiptId <= 0) {
            return next(new AppError("Invalid receipt id", 400));
        }

        const result = await runMockOcrService(receiptId);

        return res.status(200).json({
            message: "Mock OCR executed successfully",
            ...result,
        });
    } catch (err) {
        return next(err);
    }
}