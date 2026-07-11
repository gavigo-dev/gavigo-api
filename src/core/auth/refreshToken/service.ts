import RefreshTokenModel from './model'
import { dispatchError, INTERNAL_ERROR } from '@/core/errors'

export async function findOne(token: string) {
    const record = await RefreshTokenModel.findOne({ token })
    return record
}

export async function deleteOne(token: string) {
    await RefreshTokenModel.deleteOne({ token })
}

export async function createOne(token: string, userId: string) {
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) // 7 days from now
    await RefreshTokenModel.create({
        userId,
        token,
        expiresAt
    })
}
