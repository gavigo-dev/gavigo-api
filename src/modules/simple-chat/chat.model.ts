import mongoose, { InferSchemaType, Model } from 'mongoose'
import { getConnection } from '@/config/database'

const chatSchema = new mongoose.Schema(
    {
        code: {
            type: String,
            required: true,
            unique: true,
            minlength: 8,
            maxlength: 8,
            match: /^[A-Za-z0-9]{8}$/
        },
        title: { type: String, default: null, trim: true, maxlength: 100 }
    },
    { timestamps: true, versionKey: false }
)

chatSchema.index({ updatedAt: -1 })

export type ChatDocument = InferSchemaType<typeof chatSchema>
export type ChatModel = Model<ChatDocument>

const connection = getConnection('simple-chat-api')
const model =
    (connection.models.Chat as ChatModel | undefined) ||
    connection.model<ChatDocument>('Chat', chatSchema)

export default model
