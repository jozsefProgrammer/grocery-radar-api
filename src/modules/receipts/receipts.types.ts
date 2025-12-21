import { z } from "zod";

// para futuros endpoints JSON (no upload todavía)
export const CreateReceiptSchema = z.object({
    purchaseDate: z
        .string()
        .regex(/^\d{4}-\d{2}-\d{2}$/, "purchaseDate must be in YYYY-MM-DD format")
        .optional(), // ISO date
    // z.coerce.number() convierte "1" -> 1, tanto para JSON como para form-data
    storeId: z.coerce.number().int().optional(),
    totalAmount: z.coerce.number().optional(),
});

export type CreateReceiptInput = z.infer<typeof CreateReceiptSchema>;