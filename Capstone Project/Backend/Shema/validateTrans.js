import { z } from "zod"

export const validateTranSchema = z.object({
    title: z.string().min(1, "title is required"),
    amount : z.number(),
    category : z.string().optional(),
    dueDate : z.string().optional()
})