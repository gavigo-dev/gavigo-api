import { AppError } from '../errors/types'

export const NO_TOKEN_PROVIDED: AppError = {
    code: 'NO_TOKEN_PROVIDED',
    message: 'Token not provided',
    status: 401
}
export const INVALID_TOKEN: AppError = {
    code: 'INVALID_TOKEN',
    message: 'Invalid token',
    status: 401
}
export const UNAUTHORIZED_TOKEN: AppError = {
    code: 'UNAUTHORIZED_TOKEN',
    message: 'Unauthorized token',
    status: 403
}
export const SIGNUP_DUPLICATE: AppError = {
    code: 'SIGNUP_DUPLICATE',
    message: 'Email already registered',
    status: 409 // Conflict
}
export const SIGNUP_ERROR: AppError = {
    code: 'SIGNUP_ERROR',
    message: 'Fail to register user',
    status: 400
}
export const LOGIN_ERROR: AppError = {
    code: 'LOGIN_ERROR',
    message: 'Incorrect email or password',
    status: 401
}
export const USER_NOT_FOUND: AppError = {
    code: 'USER_NOT_FOUND',
    message: 'User not found',
    status: 404
}
export const USER_ROLE_ANAUTHORIZED: AppError = {
    code: 'USER_ROLE_ANAUTHORIZED',
    message: 'Forbidden: insufficient role',
    status: 403
}
