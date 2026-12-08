import { responseHandler } from '@/shared/handlers/response-handler'
import { checkDBConnection } from './app.service'

export const checkDB = responseHandler(async ({ req }) => {
    const data = await checkDBConnection()
    return { data }
})
