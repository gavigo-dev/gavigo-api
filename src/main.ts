import 'dotenv/config'

import { viteNodeApp as app } from './server'
import { connectAll } from './config/database'

const PORT = process.env.PORT || 8888

process.on('uncaughtException', (err) => {
    console.error('UNCAUGHT EXCEPTION! Shutting down...')
    console.error(err.name, err.message)
    // Perform cleanup operations if needed (e.g., close database connections)
    process.exit(1) // Exit with a non-zero code to indicate an error
})

async function startServer() {
    await connectAll()
    app.listen(PORT, () => {
        console.log(`🚀 Server running at http://localhost:${PORT}`)
    })
}

void startServer().catch((error: unknown) => {
    console.error('Failed to start server:', error)
    process.exit(1)
})

export const viteNodeApp = app
