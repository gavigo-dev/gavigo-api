import mongoose from 'mongoose'
import { getConnection } from '@/config/database'

const RefreshTokenSchema = new mongoose.Schema(
    {
        userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        token: { type: String, required: true },
        expiresAt: { type: Date, required: true }
    },
    { timestamps: true }
)

const model = getConnection('users-api').model('RefreshToken', RefreshTokenSchema)

export default model
