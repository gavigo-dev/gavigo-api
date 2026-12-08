import mongoose from 'mongoose'
import { getConnection } from '@/config/database'

const schema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true
        },
        userId: {
            type: String,
            required: true,
            index: true
        }
    },
    { timestamps: true }
)

schema.index({ userId: 1, name: 1 }, { unique: true })

const model = getConnection('minha-grana-api').model('Category', schema)

export default model
