import serverless from 'serverless-http'
import { viteNodeApp as app } from '../src/server'
import { connectAll } from '../src/config/database'

const serverlessHandler = serverless(app)

export const handler = (...args: Parameters<typeof serverlessHandler>) =>
    connectAll().then(() => serverlessHandler(...args))
