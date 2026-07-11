import { ErrorRequestHandler } from 'express'
import { ensureAppError } from '.'

export const errorHandler: ErrorRequestHandler = (err, req, res, next) => {
    // if (process.env.NODE_ENV !== 'prod') {
    console.log((err as Error).message)
    // }

    const error = ensureAppError(err)

    res.status(error.status).json(error)
}
