import { DATABASE_CONNECTION } from '@/core/constants/errors'
import { dispatchError } from '@/shared/handlers/ErrorHandler'
import mongoose from 'mongoose'

function connect(dbName: string) {
    try {
        return mongoose.createConnection(process.env.ATLAS_URI || '', {
            dbName
        })
    } catch (error) {
        dispatchError(DATABASE_CONNECTION)
    }
}

export default { connect }
