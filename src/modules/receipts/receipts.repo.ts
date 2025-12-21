import { db } from "../../db/pool";

export interface ReceiptRow {
    id: number;
    purchase_date: string | null; // viene como string porque se forzó DATE -> string
    total_amount: string | null; // NUMERIC en pg se devuelve como string por defecto
    currency: string;
    created_at: string;
}

interface InsertReceiptParams {
    userId?: number | null;
    storeId?: number | null;
    purchaseDate?: string | null; // YYYY-MM-DD
    totalAmount?: number | null;
}

export async function insertReceipt(params: InsertReceiptParams): Promise<{id: number}> {
    const query = `
        INSERT INTO grocery.receipts (user_id, store_id, purchase_date, total_amount, currency)
        VALUES ($1, $2, $3, $4, 'CRC')
        RETURNING id;
    `;

    const values = [
        params.userId ?? null,
        params.storeId ?? null,
        params.purchaseDate ?? null,
        params.totalAmount ?? null,
    ];

    const result = await db.query<{id: number}>(query, values);
    return result.rows[0];
}

interface InsertReceiptWithFileParams {
    userId?: number | null;
    storeId?: number | null;
    purchaseDate?: string | null; // YYYY-MM-DD
    totalAmount?: number | null;
    filePath: string; // ruta local del archivo 
}

export async function insertReceiptWithFile(
    params: InsertReceiptWithFileParams
): Promise<{id: number}> {
    const query = 
    `
        INSERT INTO grocery.receipts
            (user_id, store_id, purchase_date, total_amount, currency, file_path, ocr_status, ocr_raw_json)
        VALUES
            ($1, $2, $3, $4, 'CRC', $5, 'PENDING', NULL)
        RETURNING id;
    `;

    const values = [
        params.userId ?? null,
        params.storeId ?? null,
        params.purchaseDate ?? null,
        params.totalAmount ?? null,
        params.filePath,
    ];

    const result = await db.query<{id: number}>(query, values);
    return result.rows[0];
}

export async function listRecentReceipts(limit = 50): Promise<ReceiptRow[]> {
    const query = 
    `
        SELECT id, purchase_date, total_amount, currency, created_at
        FROM grocery.receipts
        ORDER BY created_at DESC
        LIMIT $1;
    `;

    const result = await db.query(query, [limit]);
    return result.rows;
}

export interface ReceiptBasic {
    id: number;
    ocr_status: string | null;
}

export async function getReceiptById(id: number): Promise<ReceiptBasic | null> {
    const result = await db.query<ReceiptBasic>(
        `
            SELECT id, ocr_status
            FROM grocery.receipts
            WHERE id = $1
        `,
        [id],
    );

    if (result.rows.length === 0) return null;
    return result.rows[0];
}

export async function updateReceiptOcrResult(
    id: number,
    status: "DONE" | "FAILED",
    rawJson: unknown,
): Promise<void> {
    await db.query(
        `
            UPDATE grocery.receipts
            SET ocr_status = $2,
                ocr_raw_json = $3
            WHERE id = $1
        `,
        [id, status, JSON.stringify(rawJson)],
    );
}

export interface MockOcrItem {
    lineNumber: number;
    rawName: string;
    quantity: number;
    unitPrice: number;
    totalPrice: number;
    currency: string;
}

export async function insertReceiptItem(
    receiptId: number,
    item: MockOcrItem,
): Promise<void> {
    await db.query(
        `
            INSERT INTO grocery.receipt_items
                (receipt_id, line_number, raw_name, quantity, unit_price, total_price, currency)
            VALUES
                ($1, $2, $3, $4, $5, $6, $7)
        `,
        [
            receiptId,
            item.lineNumber,
            item.rawName,
            item.quantity,
            item.unitPrice,
            item.totalPrice,
            item.currency,
        ],
    );
}