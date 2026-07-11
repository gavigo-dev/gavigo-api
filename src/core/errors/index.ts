import { AppError } from './types'

export const INTERNAL_ERROR: AppError = {
    code: 'INTERNAL_ERROR',
    message: 'Internal server error',
    status: 500
}

export const BAD_REQUEST: AppError = {
    code: 'BAD_REQUEST',
    message: 'Invalid request or parameters',
    status: 400
}

export const UNPROCESSABLE_ENTITY: AppError = {
    code: 'UNPROCESSABLE_ENTITY',
    message: 'Unprocessable entity',
    status: 422
}

export const ITEM_NOT_FOUND: AppError = {
    code: 'ITEM_NOT_FOUND',
    message: 'Item was not found',
    status: 404
}

export const OPERATION_NOT_ALLOWED: AppError = {
    code: 'OPERATION_NOT_ALLOWED',
    message: 'Operation not allowed',
    status: 400
}

export function dispatchError(
    errorData: AppError = INTERNAL_ERROR,
    errors?: Record<string, string>
) {
    throw {
        ...errorData,
        errors
    }
}
export function ensureAppError(
    error: any,
    defaultError: AppError = INTERNAL_ERROR
): AppError {
    if (error?.code && error?.status) {
        return error as AppError
    }
    return defaultError
}
