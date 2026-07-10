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
        amount: {
            type: Number,
            required: true
        },
        date: {
            type: String,
            required: true
        },
        paymentMethod: {
            type: String,
            enum: ['credit', 'pix', 'cash'],
            required: true
        },
        categoryId: {
            type: String,
            index: true
        },
        planId: {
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
const model = conn.model('Transaction', schema)

export default model
