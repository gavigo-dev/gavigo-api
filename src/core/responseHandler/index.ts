import { dispatchError, ensureAppError } from '@/core/errors'
import { ResponseHandler } from './types'

const responseHandler: ResponseHandler.Instance =
    (callback) => async (req, res, next) => {
        try {
            const providers: ResponseHandler.Providers = {
                req,
                res,
                next,
                fail: dispatchError
            }
            const callbackReturn = await callback(providers)

            const status = callbackReturn?.status || 200
            const json = {
                success: true,
                data: callbackReturn?.data
            }

            res.status(status).json(json)
        } catch (err) {
            const error = ensureAppError(err)
            const resp = {
                success: false,
                error: error
            }
            res.status(error.status).json(resp)
        }
    }

export default responseHandler
