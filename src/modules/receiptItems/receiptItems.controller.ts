import { Request, Response, NextFunction } from "express";

import { AppError } from "../../errors/AppError";
import { getReceiptItemsForReceipt } from "./receiptItems.service";

export async function getReceiptItems(req: Request, res: Response, next: NextFunction) {
    try {
        const idParam = req.params.id;
        const receiptId = Number(idParam);

        if(!Number.isInteger(receiptId) || receiptId <= 0) {
            return next(new AppError("Invalid receipt id", 400));
        }

        const result = await getReceiptItemsForReceipt(receiptId);

        return res.status(200).json(result);
    } catch (err) {
        return next(err);
    }
}