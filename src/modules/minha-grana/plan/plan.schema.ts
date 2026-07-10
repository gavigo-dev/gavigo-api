import { z } from 'zod'

const transactionTypeEnum = z.enum(['income', 'expense'])
const planRepetitionEnum = z.enum(['weekly', 'monthly', 'yearly'])

export const PlanCreateSchema = z.object({
    workspaceId: z.string(),
    authorId: z.string(),
    categoryId: z.string().optional(),
    transactionType: transactionTypeEnum,
    period: z.string(),
    repeat: planRepetitionEnum.optional(),
    name: z.string(),
    dueDate: z.string(),
    expectedAmount: z.number()
})

export const PlanUpdateSchema = z.object({
    workspaceId: z.string().optional(),
    authorId: z.string().optional(),
    categoryId: z.string().optional(),
    transactionType: transactionTypeEnum.optional(),
    period: z.string().optional(),
    repeat: planRepetitionEnum.optional(),
    name: z.string().optional(),
    dueDate: z.string().optional(),
    expectedAmount: z.number().optional()
})

export const PlanFindByIdSchema = z.object({
    id: z.string()
})
