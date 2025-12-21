import { AppError } from "../../errors/AppError";
import { getReceiptById } from "../receipts/receipts.repo";
import { 
    getReceiptItemsByReceiptId,
    ReceiptItemRow
} from "./receiptItems.repo";

export interface ReceiptItemsResponse {
    receiptId: number;
    items: ReceiptItemRow[];
}

export async function getReceiptItemsForReceipt(
    receiptId: number,
): Promise<ReceiptItemsResponse> {
    const receipt = await getReceiptById(receiptId);

    if (!receipt) {
        throw new AppError("Receipt not found", 404);
    }

    const items = await getReceiptItemsByReceiptId(receiptId);

    return {
        receiptId,
        items,
    };
}