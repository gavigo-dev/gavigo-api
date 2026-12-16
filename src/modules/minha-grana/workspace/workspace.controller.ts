import { responseHandler } from '@/shared/handlers/response-handler'
import { parseQueryOptions } from '@/shared/utils/query-parser'
import {
    WorkspaceFindByIdSchema,
    WorkspaceUpdateSchema,
    WorkspaceCreateSchema
} from './workspace.schema'
import * as service from './workspace.service'

export const create = responseHandler(async ({ req }) => {
    const workspace = WorkspaceCreateSchema.parse(req.body)
    const userId = req.user!._id.toString()
    const data = await service.createWorkspace(workspace, userId)
    return { data }
})

export const find = responseHandler(async ({ req }) => {
    const query = parseQueryOptions(req.query)
    const userId = req.user!._id.toString()
    const data = await service.findWorkspaces(query, userId)
    return { data }
})

export const findById = responseHandler(async ({ req }) => {
    const { id } = WorkspaceFindByIdSchema.parse(req.params)
    const userId = req.user!._id.toString()
    const data = await service.findById(id, userId)
    return { data }
})

export const findByUserId = responseHandler(async ({ req }) => {
    const userId = req.user!._id.toString()
    const data = await service.findByUserId(userId)
    return { data }
})

export const update = responseHandler(async ({ req }) => {
    const { id } = WorkspaceFindByIdSchema.parse(req.params)
    const workspace = WorkspaceUpdateSchema.parse(req.body)
    const userId = req.user!._id.toString()
    await service.updateWorkspace(id, workspace, userId)
})

export const deleteWorkspace = responseHandler(async ({ req }) => {
    const { id } = WorkspaceFindByIdSchema.parse(req.params)
    const userId = req.user!._id.toString()
    await service.deleteWorkspace(id, userId)
})
