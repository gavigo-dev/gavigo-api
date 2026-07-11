import UserModel from './user/model'
import { dispatchError } from '@/core/errors'
import {
    createPaswordHash,
    generateAccessToken,
    generateRefreshToken,
    validatePaswordHash,
    verifyAccessToken,
    verifyRefreshToken
} from './utils'
import { JwtPayload } from 'jsonwebtoken'
import {
    INVALID_TOKEN,
    LOGIN_ERROR,
    SIGNUP_DUPLICATE,
    SIGNUP_ERROR,
    USER_NOT_FOUND
} from './errors'
import * as UserService from './user/service'
import * as RefreshTokenService from './refreshToken/service'
import { z } from 'zod'

async function createTokens(userId: string, role: string = 'user') {
    const accessToken = generateAccessToken({ userId, role })
    const refreshToken = generateRefreshToken({ userId, role })

    await RefreshTokenService.createOne(refreshToken, userId)

    return { accessToken, refreshToken }
}

export async function signupUser(data: unknown) {
    try {
        const schema = z.object({
            email: z.string().email(),
            password: z.string().min(6),
            name: z.string().optional(),
            phone: z.string().optional(),
            nickname: z.string().optional()
        })
        const parsedData = schema.parse(data)
        const { hash, salt } = createPaswordHash(parsedData.password)
        const user = await UserService.create({
            ...parsedData,
            salt,
            password: hash
        })
        if (!user) return dispatchError(SIGNUP_ERROR)
        return await createTokens(user._id, user.role)
    } catch (error) {
        if ((error as any)?.errorResponse?.code === 11000) {
            dispatchError(SIGNUP_DUPLICATE)
        }
        dispatchError(SIGNUP_ERROR)
    }
}

export async function loginUser(data: unknown) {
    try {
        const schema = z.object({
            email: z.string().email(),
            password: z.string().min(6)
        })
        const parsedData = schema.parse(data)
        const user = await UserModel.findOne({ email: parsedData.email }).lean()
        if (!user) return dispatchError(USER_NOT_FOUND)

        const macth = validatePaswordHash(
            parsedData.password,
            user.password,
            user.salt
        )
        if (!macth) throw null

        return await createTokens(user._id.toString(), user.role)
    } catch (err) {
        dispatchError(LOGIN_ERROR)
    }
}

export async function logoutUser(data: unknown) {
    try {
        const schema = z.object({
            token: z.string()
        })
        const parsedData = schema.parse(data)
        await RefreshTokenService.deleteOne(parsedData.token)
    } catch (error) {
        dispatchError(INVALID_TOKEN)
    }
}

export async function refreshAccessToken(data: unknown) {
    try {
        const schema = z.object({
            token: z.string()
        })
        const parsedData = schema.parse(data)
        const payload = verifyRefreshToken(parsedData.token) as JwtPayload
        const record = await RefreshTokenService.findOne(parsedData.token)
        if (!record) throw null

        const accessToken = generateAccessToken({
            userId: payload.userId
        })
        return { accessToken }
    } catch (error) {
        dispatchError(INVALID_TOKEN)
    }
}

export async function authenticate(token: string): Promise<any> {
    try {
        const { userId } = verifyAccessToken(token) as JwtPayload
        const user = await UserService.findById(userId)
        return { user }
    } catch (error) {
        dispatchError(INVALID_TOKEN)
    }
}
