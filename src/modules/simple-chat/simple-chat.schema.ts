import { z } from 'zod'

export const ChatCodeSchema = z.string().regex(/^[A-Za-z0-9]{8}$/)

const titleSchema = z.string().trim().min(1).max(100).nullable()

export const ChatCreateSchema = z.object({
    title: titleSchema.optional()
})

export const ChatUpdateSchema = z
    .object({ title: titleSchema })
    .strict()
    .refine((value) => Object.keys(value).length > 0)

export const ChatListQuerySchema = z.object({
    page: z.coerce.number().int().min(1).default(1),
    limit: z.coerce.number().int().min(1).max(100).default(50)
})

export const MessageCreateSchema = z.object({
    text: z.string().trim().min(1).max(5000),
    author: z.string().trim().min(1).max(32)
})

const dateTimeSchema = z
    .string()
    .datetime({ offset: true })
    .transform((value) => new Date(value))

export const MessageListQuerySchema = z.object({
    from: dateTimeSchema.optional(),
    to: dateTimeSchema.optional(),
    limit: z.coerce.number().int().min(1).max(500).default(100)
})
