import mongoose, { InferSchemaType, Model } from 'mongoose'
import { getConnection } from '@/config/database'

export const memberSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true
        },
        role: {
            type: String,
            enum: ['owner', 'editor', 'viewer'],
            required: true
        }
    },
    { _id: false }
)

export const categorySchema = new mongoose.Schema(
    {
        id: { type: String, required: true },
        name: { type: String, required: true, trim: true, minlength: 1 },
        kind: {
            type: String,
            enum: ['income', 'expense'],
            required: true
        },
        color: { type: String, required: true, trim: true },
        icon: { type: String, required: true, trim: true }
    },
    { _id: false }
)

export const paymentMethodSchema = new mongoose.Schema(
    {
        id: { type: String, required: true },
        name: { type: String, required: true, trim: true, minlength: 1 }
    },
    { _id: false }
)

export const workspaceSettingsSchema = new mongoose.Schema(
    {
        currency: { type: String, required: true, trim: true, minlength: 1 },
        initialMonth: {
            type: Number,
            required: true,
            min: 1,
            max: 12,
            validate: Number.isInteger
        }
    },
    { _id: false }
)

const workspaceSchema = new mongoose.Schema(
    {
        code: {
            type: String,
            required: true,
            unique: true,
            trim: true,
            uppercase: true,
            match: /^[A-Z0-9]{6}$/
        },
        name: { type: String, required: true, trim: true, minlength: 1 },
        members: {
            type: [memberSchema],
            required: true,
            validate: {
                validator: (members: unknown[]) => members.length > 0,
                message: 'Workspace must have at least one member'
            }
        },
        categories: {
            type: [categorySchema],
            default: []
        },
        paymentMethods: {
            type: [paymentMethodSchema],
            default: []
        },
        settings: {
            type: workspaceSettingsSchema,
            required: true
        }
    },
    { timestamps: true }
)

workspaceSchema.index({ 'members.userId': 1 })
workspaceSchema.path('categories').validate(function validateCategoryIds(
    categories: Array<{ id: string }>
) {
    const ids = categories.map((category) => category.id)
    return new Set(ids).size === ids.length
}, 'Category ids must be unique within the workspace')
workspaceSchema
    .path('paymentMethods')
    .validate(function validatePaymentMethodIds(
        paymentMethods: Array<{ id: string }>
    ) {
        const ids = paymentMethods.map((paymentMethod) => paymentMethod.id)
        return new Set(ids).size === ids.length
    }, 'Payment method ids must be unique within the workspace')

export type WorkspaceDocument = InferSchemaType<typeof workspaceSchema>
export type WorkspaceModel = Model<WorkspaceDocument>

const connection = getConnection('minha-grana-api')
const model =
    (connection.models.Workspace as WorkspaceModel | undefined) ||
    connection.model<WorkspaceDocument>('Workspace', workspaceSchema)

export default model
