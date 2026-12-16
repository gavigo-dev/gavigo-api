import { z } from 'zod'

const periodSchema = z
    .string()
    .regex(/^\d{4}-(0[1-9]|1[0-2])$/, 'period must use YYYY-MM format')

const objectIdSchema = z.string().regex(/^[a-f\d]{24}$/i, 'invalid ObjectId')

export const PlanCreateSchema = z.object({
    workspaceId: objectIdSchema,
    period: periodSchema,
    categoryId: z.string().trim().min(1),
    kind: z.enum(['income', 'expense']),
    description: z.string().trim().min(1),
    expectedAmount: z.number().positive(),
    repeat: z.enum(['none', 'monthly', 'yearly']).default('none')
})

export const PlanUpdateSchema = PlanCreateSchema.omit({
    workspaceId: true
}).partial()
