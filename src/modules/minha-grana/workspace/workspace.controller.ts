import { responseHandler } from '@/shared/handlers/ResponseHandler'
import { parseQueryOptions } from '@/shared/utils/queryParser'
import {
    WorkspaceFindByIdSchema,
    WorkspaceUpdateSchema,
    WorkspaceCreateSchema,
} from './workspace.schema'
import * as service from './workspace.service'

export const create = responseHandler(async ({ req }) => {
    const workspace = WorkspaceCreateSchema.parse(req.body)
    const data = await service.createWorkspace(workspace)
    return { data }
})

export const find = responseHandler(async ({ req }) => {
    const query = parseQueryOptions(req.query)
    const data = await service.findWorkspaces(query)
    return { data }
})

export const findById = responseHandler(async ({ req }) => {
    const { id } = WorkspaceFindByIdSchema.parse(req.params)
    const data = await service.findById(id)
    return { data }
})


export const update = responseHandler(async ({ req }) => {
    const { id } = WorkspaceFindByIdSchema.parse(req.params)
    const workspace = WorkspaceUpdateSchema.parse(req.body)
    await service.updateWorkspace(id, workspace)
})

export const deleteWorkspace = responseHandler(async ({ req }) => {
    const { id } = WorkspaceFindByIdSchema.parse(req.params)
    await service.deleteWorkspace(id, req.user?.id)
})
