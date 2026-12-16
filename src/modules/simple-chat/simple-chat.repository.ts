import ChatModel from './chat.model'
import MessageModel from './message.model'
import { Chat, ChatCreate, ChatUpdate, toChatDTO } from './chat.entity'
import { ChatMessage, MessageCreate, toMessageDTO } from './message.entity'

export const simpleChatRepository = {
    async createChat(code: string, data: ChatCreate) {
        const document = await ChatModel.create({
            code,
            title: data.title?.trim() || null
        })
        return toChatDTO(document.toObject() as unknown as Chat)
    },

    async listChats(page: number, limit: number) {
        const [documents, total] = await Promise.all([
            ChatModel.find()
                .sort({ updatedAt: -1 })
                .skip((page - 1) * limit)
                .limit(limit)
                .lean()
                .exec(),
            ChatModel.countDocuments()
        ])
        return {
            items: documents.map((document) =>
                toChatDTO(document as unknown as Chat)
            ),
            total,
            page,
            limit,
            pages: Math.ceil(total / limit)
        }
    },

    async findChatByCode(code: string) {
        const document = await ChatModel.findOne({ code }).lean().exec()
        return document ? toChatDTO(document as unknown as Chat) : null
    },

    async updateChat(code: string, data: ChatUpdate) {
        const document = await ChatModel.findOneAndUpdate(
            { code },
            { $set: data },
            { new: true, runValidators: true }
        )
            .lean()
            .exec()
        return document ? toChatDTO(document as unknown as Chat) : null
    },

    async deleteChat(code: string) {
        const document = await ChatModel.findOneAndDelete({ code })
            .lean()
            .exec()
        if (!document) return null
        await MessageModel.deleteMany({ chatId: code }).exec()
        return toChatDTO(document as unknown as Chat)
    },

    async createMessage(data: MessageCreate) {
        const document = await MessageModel.create(data)
        return toMessageDTO(document.toObject() as unknown as ChatMessage)
    },

    async listMessages(chatId: string, from: Date, to: Date, limit: number) {
        const filter = {
            chatId,
            createdAt: { $gte: from, $lte: to }
        }
        const documents = await MessageModel.find(filter)
            .sort({ createdAt: 1, _id: 1 })
            .limit(limit + 1)
            .lean()
            .exec()
        const hasMore = documents.length > limit
        const items = (hasMore ? documents.slice(0, limit) : documents).map(
            (document) => toMessageDTO(document as unknown as ChatMessage)
        )
        return { items, hasMore }
    }
}
