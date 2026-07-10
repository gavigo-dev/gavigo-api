import mongoose from 'mongoose'
import dbConfig from '@/config/database'

const schema = new mongoose.Schema(
    {
        transactionType: {
            type: String,
            enum: ['income', 'expense'],
            required: true
        },
        name: {
            type: String,
            required: true
        },
        expectedAmount: {
            type: Number,
            required: true
        },
        dueDate: {
            type: String
        },
        period: {
            type: String,
            required: true
        },
        repeat: {
            type: String,
            enum: ['weekly', 'monthly', 'yearly']
        },
        categoryId: {
            type: String,
            index: true
        },
        authorId: {
            type: String,
            required: true,
            index: true
        },
        workspaceId: {
            type: String,
            required: true,
            index: true
        }
    },
    { timestamps: true }
)

const conn = dbConfig.connect('minha-grana-api')
const model = conn.model('Plan', schema)

export default model
