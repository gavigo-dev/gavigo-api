import mongoose from 'mongoose'
import { getConnection } from '@/config/database'

const schema = new mongoose.Schema(
    {
        code: {
            type: String,
            required: true,
            unique: true
        },
        owner: {
            type: String,
            required: true
        },
        members: {
            type: [String],
            required: true
        },
        categories: {
            type: [String],
            required: true
        },
        name: {
            type: String
        },
        description: {
            type: String
        }
    },
    { timestamps: true }
)

const model = getConnection('minha-grana-api').model('Workspace', schema)

export default model
