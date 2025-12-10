import { CreateReceiptInput } from "./receipts.types";
import { insertReceipt, listRecentReceipts, ReceiptRow } from "./receipts.repo";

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

export async function listReceiptsService(): Promise<ReceiptRow[]> {
    return listRecentReceipts(50);
}