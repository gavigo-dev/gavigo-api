import { OPERATION_NOT_ALLOWED } from '@/core/constants/errors'
import { dispatchError } from '@/shared/handlers/ErrorHandler'
import { QueryOptions } from '@/shared/utils/queryParser'
import { WorkspaceCreate, WorkspaceUpdate } from './workspace.entity'
import { workspaceRepository } from './workspace.repository'

export const createWorkspace = async (body: WorkspaceCreate) => {
    const workspace = await workspaceRepository.create(body)
    return workspace
}

export const findWorkspaces = async (options: QueryOptions) => {
    const workspaces = await workspaceRepository.readAll({}, options)
    return { workspaces }
}

export const findById = async (id: string) => {
    const workspace = await workspaceRepository.findById(id)
    return workspace
}

export const updateWorkspace = async (id: string, body: WorkspaceUpdate) => {
    await workspaceRepository.update(id, body)
}

export const deleteWorkspace = async (id: string, authorId: string) => {
    const allowed = authorId !== id
    if (!allowed) dispatchError(OPERATION_NOT_ALLOWED)
    await workspaceRepository.delete(id)
}
