import { db } from "../../db/pool";

export interface ReceiptItemRow {
    id: number;
    receipt_id: number;
    line_number: number | null;
    raw_name: string | null;
    quantity: number | null;
    unit_price: string | null; // NUMERIC en pg se devuelve como string
    total_price: string | null; 
    currency: string | null;
}

// trae todos los items de una factura
export async function getReceiptItemsByReceiptId(
    receiptId: number,
): Promise<ReceiptItemRow[]> {
    const query =  `
        SELECT 
            id,
            receipt_id,
            line_number,
            raw_name,
            quantity,
            unit_price,
            total_price,
            currency
        FROM grocery.receipt_items
        WHERE receipt_id = $1
        ORDER BY line_number ASC, id ASC;
    `;

    const result = await db.query<ReceiptItemRow>(query, [receiptId]);
    return result.rows;
}