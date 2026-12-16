import { Types } from 'mongoose'

export interface ChatMessage {
    _id: Types.ObjectId
    chatId: string
    text: string
    author: string
    createdAt: Date
    updatedAt: Date
}

export type MessageCreate = {
    chatId: string
    text: string
    author: string
}

export function toMessageDTO(message: ChatMessage) {
    return {
        id: message._id.toString(),
        chatId: message.chatId,
        text: message.text,
        author: message.author,
        createdAt: message.createdAt
    }
}
