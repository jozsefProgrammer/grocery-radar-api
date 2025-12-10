import { db } from "../../db/pool";

export interface ProductRow {
    id: number;
    normalized_name: string;
    brand: string | null;
    category: string | null;
    subcategory: string | null;
}

export async function searchProductsRepo(search: string): Promise<ProductRow[]> {
    const query = 
    `
        SELECT id, normalized_name, brand, category, subcategory
        FROM grocery.products
        WHERE ($1 = '' OR normalized_name ILIKE '%' || $1 || '%')
        ORDER BY normalized_name
        LIMIT 50;
    `;

    const result = await db.query(query, [search]);
    return result.rows;
}