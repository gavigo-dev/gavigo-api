import { randomInt } from 'node:crypto'
import { ITEM_NOT_FOUND } from '@/shared/constants/errors'
import { dispatchError } from '@/shared/handlers/error-handler'
import { ChatCreate, ChatUpdate } from './chat.entity'
import { MessageCreate } from './message.entity'
import { simpleChatRepository } from './simple-chat.repository'

const CHAT_CODE_CHARACTERS =
    'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'

function createChatCode(): string {
    return Array.from({ length: 8 }, () =>
        CHAT_CODE_CHARACTERS.charAt(randomInt(CHAT_CODE_CHARACTERS.length))
    ).join('')
}

function isDuplicateIdError(error: unknown): boolean {
    return (
        typeof error === 'object' &&
        error !== null &&
        'code' in error &&
        error.code === 11000
    )
}

export const createChat = async (data: ChatCreate) => {
    for (let attempt = 0; attempt < 5; attempt += 1) {
        try {
            return await simpleChatRepository.createChat(createChatCode(), data)
        } catch (error) {
            if (!isDuplicateIdError(error)) throw error
        }
    }
    throw new Error('Unable to generate a unique chat code')
}

export const listChats = (page: number, limit: number) =>
    simpleChatRepository.listChats(page, limit)

export const findChatByCode = async (code: string) => {
    const chat = await simpleChatRepository.findChatByCode(code)
    if (!chat) dispatchError(ITEM_NOT_FOUND)
    return chat
}

export const updateChat = async (code: string, data: ChatUpdate) => {
    const chat = await simpleChatRepository.updateChat(code, data)
    if (!chat) dispatchError(ITEM_NOT_FOUND)
    return chat
}

export const deleteChat = async (code: string) => {
    const chat = await simpleChatRepository.deleteChat(code)
    if (!chat) dispatchError(ITEM_NOT_FOUND)
    return chat
}

export const createMessage = async (
    chatId: string,
    data: Omit<MessageCreate, 'chatId'>
) => {
    await findChatByCode(chatId)
    return simpleChatRepository.createMessage({ ...data, chatId })
}

export const listMessages = async (
    chatId: string,
    from: Date,
    to: Date,
    limit: number
) => {
    await findChatByCode(chatId)
    return simpleChatRepository.listMessages(chatId, from, to, limit)
}
