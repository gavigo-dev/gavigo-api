import { z } from 'zod'

export const WorkspaceCreateSchema = z.object({
    authorId: z.string(),
    code: z.string(),
    name: z.string(),
    description: z.string().optional()
})

export const WorkspaceUpdateSchema = z.object({
    name: z.string().optional(),
    description: z.string().optional()
})

export const WorkspaceFindByIdSchema = z.object({
    id: z.string()
})
