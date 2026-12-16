import { ErrorRequestHandler } from 'express'
import { ApiError } from '@/shared/classes/api-error.class'
import { INTERNAL_ERROR } from '@/shared/constants/errors'
import { ErrorDataConstant } from './types/error-types'

export const dispatchError = (
    errorData: ErrorDataConstant,
    errors?: Record<string, string>
): never => {
    throw new ApiError(errorData, errors)
}

export const errorHandler: ErrorRequestHandler = (err, req, res, next) => {
    if (process.env.NODE_ENV !== 'prod') {
        console.log((err as Error).message)
    }

    const error = err instanceof ApiError ? err : new ApiError(INTERNAL_ERROR)

    res.status(error.status).json(error.toDTO())
}
