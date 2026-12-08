import mongoose from 'mongoose'
import { getConnection } from '@/config/database'

const billItemSchema = new mongoose.Schema(
    {
        categoryId: {
            type: String,
            required: true
        },
        expectedAmount: {
            type: String,
            required: true
        }
    },
    { _id: false }
)

const schema = new mongoose.Schema(
    {
        userId: {
            type: String,
            required: true,
            index: true
        },
        bill: {
            type: [billItemSchema],
            required: true
        },
        name: {
            type: String,
            required: true
        },
        icon: {
            type: String
        },
        description: {
            type: String
        }
    },
    { timestamps: true }
)

const model = getConnection('minha-grana-api').model('Billing', schema)

export default model
