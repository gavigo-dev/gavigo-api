import mongoose, { InferSchemaType, Model } from 'mongoose'
import { getConnection } from '@/config/database'

const planSchema = new mongoose.Schema(
    {
        workspaceId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Workspace',
            required: true,
            index: true
        },
        period: {
            type: String,
            required: true,
            trim: true,
            match: /^\d{4}-(0[1-9]|1[0-2])$/
        },
        categoryId: { type: String, required: true, trim: true, minlength: 1 },
        kind: {
            type: String,
            enum: ['income', 'expense'],
            required: true
        },
        description: { type: String, required: true, trim: true, minlength: 1 },
        expectedAmount: {
            type: Number,
            required: true,
            min: [0.01, 'expectedAmount must be greater than zero']
        },
        repeat: {
            type: String,
            enum: ['none', 'monthly', 'yearly'],
            required: true,
            default: 'none'
        },
        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
            index: true
        }
    },
    { timestamps: true }
)

planSchema.index({ workspaceId: 1, period: 1 })
planSchema.index({ workspaceId: 1, categoryId: 1 })
planSchema.index({ workspaceId: 1, period: 1, categoryId: 1 })

export type PlanDocument = InferSchemaType<typeof planSchema>
export type PlanModel = Model<PlanDocument>

const connection = getConnection('minha-grana-api')
const model =
    (connection.models.Plan as PlanModel | undefined) ||
    connection.model<PlanDocument>('Plan', planSchema)

export default model
