export interface Chat {
    code: string
    title: string | null
    createdAt: Date
    updatedAt: Date
}

export type ChatCreate = { title?: string | null }
export type ChatUpdate = Partial<ChatCreate>

export function toChatDTO(chat: Chat) {
    return {
        code: chat.code,
        title: chat.title,
        createdAt: chat.createdAt,
        updatedAt: chat.updatedAt
    }
}
