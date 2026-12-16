import mongoose, { InferSchemaType, Model } from 'mongoose'
import { getConnection } from '@/config/database'

const messageSchema = new mongoose.Schema(
    {
        chatId: { type: String, required: true, index: true },
        text: { type: String, required: true, trim: true, maxlength: 5000 },
        author: { type: String, required: true, trim: true, maxlength: 32 }
    },
    { timestamps: true, versionKey: false }
)

messageSchema.index({ chatId: 1, createdAt: 1, _id: 1 })

export type MessageDocument = InferSchemaType<typeof messageSchema>
export type MessageModel = Model<MessageDocument>

const connection = getConnection('simple-chat-api')
const model =
    (connection.models.ChatMessage as MessageModel | undefined) ||
    connection.model<MessageDocument>('ChatMessage', messageSchema)

export default model
