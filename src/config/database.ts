import mongoose, { type Connection } from 'mongoose'

export type DatabaseName =
    | 'users-api'
    | 'minha-grana-api'
    | 'disney-api'
    | 'simple-chat-api'

const connections: Record<DatabaseName, Connection> = {
    'users-api': mongoose.createConnection(),
    'minha-grana-api': mongoose.createConnection(),
    'disney-api': mongoose.createConnection(),
    'simple-chat-api': mongoose.createConnection()
}

const connectionPromises: Partial<Record<DatabaseName, Promise<Connection>>> =
    {}

export function getConnection(dbName: DatabaseName): Connection {
    return connections[dbName]
}

export async function connectAll(): Promise<void> {
    const uri = process.env.ATLAS_URI
    if (!uri) {
        throw new Error('ATLAS_URI is not configured')
    }

    await Promise.all(
        (Object.keys(connections) as DatabaseName[]).map(async (dbName) => {
            const connection = connections[dbName]
            if (connection.readyState === 1) return

            const existingPromise = connectionPromises[dbName]
            if (existingPromise) {
                await existingPromise
                return
            }

            const connectionPromise = connection
                .openUri(uri, { dbName })
                .catch((error: unknown) => {
                    delete connectionPromises[dbName]
                    throw new Error(
                        `Failed to connect to database "${dbName}"`,
                        { cause: error }
                    )
                })
            connectionPromises[dbName] = connectionPromise
            await connectionPromise
        })
    )
}
