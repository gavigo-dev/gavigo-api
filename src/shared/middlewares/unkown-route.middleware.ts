import { Request, Response } from 'express'
import { ApiError } from '@/shared/classes/api-error.class'
import { ROUTE_NOT_FOUND } from '@/shared/constants/errors'

export const routeNotFound = async (req: Request, res: Response) => {
    const error = new ApiError(ROUTE_NOT_FOUND, {
        path: req.originalUrl
    })

    const resp = {
        success: false,
        error: error.toDTO()
    }
    res.status(error.status).json(resp)
}
