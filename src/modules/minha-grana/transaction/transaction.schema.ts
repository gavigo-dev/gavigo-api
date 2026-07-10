import { z } from 'zod'

const transactionTypeEnum = z.enum(['income', 'expense'])
const paymentMethodEnum = z.enum(['credit', 'pix', 'cash'])

export const TransactionCreateSchema = z.object({
    transactionType: transactionTypeEnum,
    name: z.string(),
    amount: z.number(),
    date: z.string(),
    paymentMethod: paymentMethodEnum,
    categoryId: z.string().optional(),
    planId: z.string().optional(),
    workspaceId: z.string(),
    authorId: z.string()
})

export const TransactionUpdateSchema = z.object({
    transactionType: transactionTypeEnum.optional(),
    name: z.string().optional(),
    amount: z.number().optional(),
    date: z.string().optional(),
    paymentMethod: paymentMethodEnum.optional(),
    categoryId: z.string().optional(),
    planId: z.string().optional()
})

export const TransactionFindByIdSchema = z.object({
    id: z.string()
})
