import { z } from 'zod'

const objectIdSchema = z.string().regex(/^[a-f\d]{24}$/i, 'invalid ObjectId')

export const TransactionCreateSchema = z.object({
    workspaceId: objectIdSchema,
    planId: objectIdSchema.optional(),
    categoryId: z.string().trim().min(1),
    kind: z.enum(['income', 'expense']),
    amount: z.number().positive(),
    paymentMethodId: z.string().trim().min(1),
    description: z.string().trim().min(1),
    date: z.coerce.date()
})

export const TransactionUpdateSchema = TransactionCreateSchema.omit({
    workspaceId: true
}).partial()

export const TransactionFindByIdSchema = z.object({
    id: z.string()
})
