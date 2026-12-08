import mongoose from 'mongoose'
import dbConfig from '@/config/database'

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

const conn = dbConfig.connect('minha-grana-api')
const model = conn.model('Workspace', schema)

export default model
