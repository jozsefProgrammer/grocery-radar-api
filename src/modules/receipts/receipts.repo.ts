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