import { responseHandler } from '@/shared/handlers/ResponseHandler'
import { checkDBConnection } from './app.service'

export const checkDB = responseHandler(async ({ req }) => {
    const data = await checkDBConnection()
    return { data }
})
