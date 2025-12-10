import { z } from "zod";

// para futuros endpoints JSON (no upload todavía)
export const CreateReceiptSchema = z.object({
    purchaseDate: z
        .string()
        .regex(/^\d{4}-\d{2}-\d{2}$/, "purchaseDate must be in YYYY-MM-DD format")
        .optional(), // ISO date
    storeId: z.number().optional(),
    totalAmount: z.number().optional(),
});

export type CreateReceiptInput = z.infer<typeof CreateReceiptSchema>;