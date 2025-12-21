import { CreateReceiptInput } from "./receipts.types";
import { 
    insertReceipt, 
    insertReceiptWithFile,
    listRecentReceipts, 
    ReceiptRow,
    getReceiptById,
    updateReceiptOcrResult,
    insertReceiptItem,
    MockOcrItem,
} from "./receipts.repo";
import { AppError } from "../../errors/AppError";

export async function createReceiptService(input: CreateReceiptInput): Promise<{id: number}> {
    const { purchaseDate, storeId, totalAmount } = input;

    // Aquí debe ir la lógica de negocio adicional en el futuro
    // (validar existencia de store, usuario autenticado, etc)

    const row = await insertReceipt({
        userId: null, // más adelante: user autenticado
        storeId: storeId ?? null,
        purchaseDate: purchaseDate ?? null, // Ya validado como YYYY-MM-DD por Zod
        totalAmount: totalAmount ?? null,
    });

    return {id: row.id};
}

export async function createReceiptFromUploadService(
    input: CreateReceiptInput & { filePath: string },
): Promise<{id: number}> {
    const { purchaseDate, storeId, totalAmount, filePath } = input;

    const row = await insertReceiptWithFile({
        userId: null, // futuro user autenticado
        storeId: storeId ?? null,
        purchaseDate: purchaseDate ?? null,
        totalAmount: totalAmount ?? null,
        filePath,
    });

    return {id: row.id};
}

export async function listReceiptsService(): Promise<ReceiptRow[]> {
    return listRecentReceipts(50);
}

export async function runMockOcrService(receiptId: number): Promise<{ itemsInserted: number }> {
    const receipt = await getReceiptById(receiptId);
    if (!receipt) {
        throw new AppError("Receipt not found", 400);
    }

    if (receipt.ocr_status === "DONE") {
        throw new AppError("Receipt already processed by OCR", 400);
    }

    // esto simula la respuesta de un OCR real...
    const ocrResult = {
        text: "Simulated OCR output",
        lines: [
            {
                description: "Dona de dulce de leche",
                quantity: 1,
                unitPrice: 775,
                totalPrice: 775,
            },
            {
                description: "Pan natillero grande",
                quantity: 1,
                unitPrice: 1700,
                totalPrice: 1700,
            },
        ],
        currency: "CRC",
    };

    // Se convierten esas lines a MockOcrItem y se guardan...
    const items: MockOcrItem[] = ocrResult.lines.map((line, index) => ({
        lineNumber: index + 1,
        rawName: line.description,
        quantity: line.quantity,
        unitPrice: line.unitPrice,
        totalPrice: line.totalPrice,
        currency: ocrResult.currency,
    }));

    for (const item of items) {
        await insertReceiptItem(receiptId, item);
    }

    await updateReceiptOcrResult(receiptId, "DONE", ocrResult);

    return {itemsInserted: items.length};
}