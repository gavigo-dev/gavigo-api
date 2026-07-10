import mongoose from 'mongoose'
import dbConfig from '@/config/database'

const categorySchema = new mongoose.Schema({
    id: {
        type: String,
        required: true
    },
    name: {
        type: String,
        required: true
    },
    icon: {
        type: String
    },
    color: {
        type: String
    },
    description: {
        type: String
    }
})

const schema = new mongoose.Schema(
    {
        code: {
            type: String,
            required: true
        },
        name: {
            type: String,
            required: true
        },
        description: {
            type: String
        },
        members: {
            type: [String],
            required: true
        },
        categories: {
            type: [categorySchema],
            required: true,
            default: []
        }
    },
    { timestamps: true }
)

const conn = dbConfig.connect('minha-grana-api')
const model = conn.model('Workspace', schema)

export default model
