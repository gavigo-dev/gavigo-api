import mongoose, { InferSchemaType, Model } from 'mongoose'
import { getConnection } from '@/config/database'

const transactionSchema = new mongoose.Schema(
    {
        workspaceId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Workspace',
            required: true
        },
        planId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Plan',
            default: undefined
        },
        categoryId: { type: String, required: true, trim: true, minlength: 1 },
        kind: {
            type: String,
            enum: ['income', 'expense'],
            required: true
        },
        amount: {
            type: Number,
            required: true,
            min: [0.01, 'amount must be greater than zero']
        },
        paymentMethodId: {
            type: String,
            required: true,
            trim: true,
            minlength: 1
        },
        description: { type: String, required: true, trim: true, minlength: 1 },
        date: { type: Date, required: true },
        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true
        }
    },
    { timestamps: true }
)

transactionSchema.index({ workspaceId: 1, date: 1 })
transactionSchema.index({ workspaceId: 1, categoryId: 1 })
transactionSchema.index({ workspaceId: 1, paymentMethodId: 1 })
transactionSchema.index({ workspaceId: 1, planId: 1 })
transactionSchema.index({ workspaceId: 1, kind: 1, date: 1 })

export type TransactionDocument = InferSchemaType<typeof transactionSchema>
export type TransactionModel = Model<TransactionDocument>

const connection = getConnection('minha-grana-api')
const model =
    (connection.models.Transaction as TransactionModel | undefined) ||
    connection.model<TransactionDocument>('Transaction', transactionSchema)

export default model
