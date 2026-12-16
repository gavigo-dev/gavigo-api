import { getConnection } from '@/config/database'
import { dispatchError } from '@/shared/handlers/error-handler'
import { DATABASE_CONNECTION } from '../../shared/constants/errors'

export const checkDBConnection = async () => {
    const connection = getConnection('users-api')
    const db = connection.db
    if (!db) return dispatchError(DATABASE_CONNECTION)
    if (connection.readyState !== 1) return dispatchError(DATABASE_CONNECTION)

    try {
        await db.admin().ping()
        return { status: 'connected' }
    } catch {
        dispatchError(DATABASE_CONNECTION)
    }
}
