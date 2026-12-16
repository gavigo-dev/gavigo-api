import { responseHandler } from '@/shared/handlers/response-handler'
import * as GeminiService from './gemini.service'

export const message = responseHandler(async ({ req }) => {
    const data = await GeminiService.message(req.body)
    return { data }
})

export const countTokens = responseHandler(async ({ req }) => {
    const data = await GeminiService.countTokens(req.body)
    return { data }
})
