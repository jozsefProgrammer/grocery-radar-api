import { searchProductsRepo, ProductRow } from "./products.repo";

export async function searchProductsService(search?: string): Promise<ProductRow[]> {
    const term = search?.trim() ?? "";
    return searchProductsRepo(term);
}