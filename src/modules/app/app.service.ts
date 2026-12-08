import dbConfig from '@/config/database'
import { dispatchError } from '@/shared/handlers/ErrorHandler'
import { DATABASE_CONNECTION } from '../../core/constants/errors'

export const checkDBConnection = async () => {
    try {
        const conn = dbConfig.connect('users-api')
    } catch (error) {
        dispatchError(DATABASE_CONNECTION)
    }
}
