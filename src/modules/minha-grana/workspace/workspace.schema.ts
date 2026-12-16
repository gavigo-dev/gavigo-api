import { z } from 'zod'

const memberSchema = z.object({
    userId: z.string().regex(/^[a-f\d]{24}$/i, 'invalid ObjectId'),
    role: z.enum(['owner', 'editor', 'viewer'])
})

const categorySchema = z.object({
    id: z.string().trim().min(1),
    name: z.string().trim().min(1),
    kind: z.enum(['income', 'expense']),
    color: z.string().trim().min(1),
    icon: z.string().trim().min(1)
})

const paymentMethodSchema = z.object({
    id: z.string().trim().min(1),
    name: z.string().trim().min(1)
})

const settingsSchema = z.object({
    currency: z.string().trim().min(1),
    initialMonth: z.number().int().min(1).max(12)
})

export const WorkspaceCreateSchema = z.object({
    name: z.string().trim().min(1),
    members: z.array(memberSchema).min(1),
    categories: z.array(categorySchema).default([]),
    paymentMethods: z.array(paymentMethodSchema).default([]),
    settings: settingsSchema
})

export const WorkspaceUpdateSchema = z.object({
    name: z.string().trim().min(1).optional(),
    members: z.array(memberSchema).min(1).optional(),
    categories: z.array(categorySchema).optional(),
    paymentMethods: z.array(paymentMethodSchema).optional(),
    settings: settingsSchema.optional()
})

export const WorkspaceFindByIdSchema = z.object({
    id: z.string()
})
