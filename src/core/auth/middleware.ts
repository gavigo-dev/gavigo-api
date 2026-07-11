import { NextFunction, Request, Response } from 'express'
import {
    INVALID_TOKEN,
    NO_TOKEN_PROVIDED,
    UNAUTHORIZED_TOKEN,
    USER_ROLE_ANAUTHORIZED
} from './errors'
import { dispatchError, ensureAppError } from '@/core/errors'
import { authenticate } from './service'
import { UserRole } from './user/types'

export const requireAuth = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const authHeader = req.headers?.authorization
        if (!authHeader) return dispatchError(NO_TOKEN_PROVIDED)

        if (!authHeader.startsWith('Bearer '))
            return dispatchError(INVALID_TOKEN)

        const token = authHeader.split(' ')[1]
        if (!token) return dispatchError(INVALID_TOKEN)

        const data = await authenticate(token)

        if (!data?.user) return dispatchError(UNAUTHORIZED_TOKEN)

        req.user = data.user
        next()
    } catch (err) {
        const error = ensureAppError(err)
        const resp = {
            success: false,
            error: error
        }
        res.status(error.status).json(resp)
    }
}

export const authorizeRoles =
    (...allowedRoles: UserRole[]) =>
    (req: Request, res: Response, next: NextFunction) => {
        try {
            const user = req.user
            if (!user || !allowedRoles.includes(user.role)) {
                return dispatchError(USER_ROLE_ANAUTHORIZED)
            }
            next()
        } catch (err) {
            const error = ensureAppError(err)

            const resp = {
                success: false,
                error: error
            }
            res.status(error.status).json(resp)
        }
    }
