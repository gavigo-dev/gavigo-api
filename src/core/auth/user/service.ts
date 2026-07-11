import { dispatchError, OPERATION_NOT_ALLOWED } from '@/core/errors'
import UserModel from './model'

function toDTO(doc: any) {
    return {
        _id: doc._id,
        email: doc.email,
        role: doc.role,
        name: doc.name,
        phone: doc.phone,
        nickname: doc.nickname,
        createdAt: doc.createdAt,
        updatedAt: doc.updatedAt
    }
}

export async function find() {
    const doc = await UserModel.find({}).limit(10).lean()
    return doc ? toDTO(doc) : null
}

export async function findById(userId: string) {
    const doc = await UserModel.findById(userId).lean()
    return doc ? toDTO(doc) : null
}

export async function findByEmail(email: string) {
    const doc = await UserModel.findOne({ email }).lean()
    return doc ? toDTO(doc) : null
}

export async function create(data: any) {
    const doc = await UserModel.create(data)
    return doc ? toDTO(doc.toObject()) : null
}

export async function updateUser(id: string, data: any) {
    const doc = await UserModel.findByIdAndUpdate(id, data, {
        new: true
    }).lean()
    return doc ? toDTO(doc) : null
}

export async function deleteUser(id: string, authorId?: string) {
    if (!authorId || authorId === id) {
        dispatchError(OPERATION_NOT_ALLOWED)
    }
    await UserModel.findByIdAndDelete(id).lean()
}
