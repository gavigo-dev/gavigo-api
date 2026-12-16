import { BAD_REQUEST } from '@/shared/constants/errors'
import { dispatchError } from '@/shared/handlers/error-handler'
import { responseHandler } from '@/shared/handlers/response-handler'
import { z } from 'zod'
import {
    ChatCreateSchema,
    ChatCodeSchema,
    ChatListQuerySchema,
    ChatUpdateSchema,
    MessageCreateSchema,
    MessageListQuerySchema
} from './simple-chat.schema'
import * as service from './simple-chat.service'

function parseRequest<T>(schema: z.ZodType<T>, input: unknown): T {
    const result = schema.safeParse(input)
    if (!result.success) {
        const errors = Object.fromEntries(
            result.error.issues.map((issue) => [
                issue.path.join('.') || 'request',
                issue.message
            ])
        )
        dispatchError(BAD_REQUEST, errors)
    }
    return result.data
}

function parseChatCode(code: unknown): string {
    return parseRequest<string>(ChatCodeSchema, code)
}

export const create = responseHandler(async ({ req }) => {
    const body = parseRequest<ReturnType<typeof ChatCreateSchema.parse>>(
        ChatCreateSchema,
        req.body
    )
    const data = await service.createChat(body)
    return { status: 201, data }
})

export const find = responseHandler(async ({ req }) => {
    const query = parseRequest<ReturnType<typeof ChatListQuerySchema.parse>>(
        ChatListQuerySchema,
        req.query
    )
    const data = await service.listChats(query.page, query.limit)
    return { data }
})

export const findByCode = responseHandler(async ({ req }) => {
    const code = parseChatCode(req.params.code)
    const data = await service.findChatByCode(code)
    return { data }
})

export const update = responseHandler(async ({ req }) => {
    const code = parseChatCode(req.params.code)
    const body = parseRequest<ReturnType<typeof ChatUpdateSchema.parse>>(
        ChatUpdateSchema,
        req.body
    )
    const data = await service.updateChat(code, body)
    return { data }
})

export const deleteChat = responseHandler(async ({ req }) => {
    const code = parseChatCode(req.params.code)
    const data = await service.deleteChat(code)
    return { data }
})

export const createMessage = responseHandler(async ({ req }) => {
    const chatId = parseChatCode(req.params.code)
    const body = parseRequest<ReturnType<typeof MessageCreateSchema.parse>>(
        MessageCreateSchema,
        req.body
    )
    const data = await service.createMessage(chatId, body)
    return { status: 201, data }
})

export const findMessages = responseHandler(async ({ req }) => {
    const chatId = parseChatCode(req.params.code)
    const query = parseRequest<ReturnType<typeof MessageListQuerySchema.parse>>(
        MessageListQuerySchema,
        req.query
    )
    const from = query.from ?? new Date(0)
    const to = query.to ?? new Date()
    if (from > to) {
        dispatchError(BAD_REQUEST, {
            from: 'from must be earlier than or equal to to'
        })
    }

    const data = await service.listMessages(chatId, from, to, query.limit)
    return { data: { ...data, from, to } }
})
