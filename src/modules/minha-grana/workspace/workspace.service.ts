import { dispatchError } from '@/shared/handlers/error-handler'
import { QueryOptions } from '@/shared/utils/query-parser'
import { ITEM_NOT_FOUND, OPERATION_NOT_ALLOWED } from '@/shared/constants/errors'
import {
    WorkspaceCreate,
    WorkspaceCreateBody,
    WorkspaceUpdate
} from './workspace.entity'
import { workspaceRepository } from './workspace.repository'

function generateWorkspaceCode() {
    return Array.from(
        { length: 6 },
        () =>
            'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'[
                Math.floor(Math.random() * 36)
            ]
    ).join('')
}

export const createWorkspace = async (
    body: WorkspaceCreateBody,
    userId: string
) => {
    const code = generateWorkspaceCode()
    const config = {
        ...body,
        owner: userId,
        code
    }
    const workspace = await workspaceRepository.create(config)
    return workspace
}

export const findWorkspaces = async (options: QueryOptions) => {
    const workspaces = await workspaceRepository.readAll({}, options)
    return { workspaces }
}

export const findById = async (id: string, userId: string) => {
    const workspace = await workspaceRepository.findById(id)
    if (!workspace) {
        dispatchError(ITEM_NOT_FOUND)
    } else if (
        !workspace.members.includes(userId.toString()) &&
        workspace.owner !== userId.toString()
    ) {
        console.log(userId)
        dispatchError(OPERATION_NOT_ALLOWED)
    }
    return workspace
}

export const findByUserId = async (userId: string) => {
    const workspace = await workspaceRepository.findByUserId(userId)
    if (!workspace) {
        dispatchError(ITEM_NOT_FOUND)
    } else if (
        !workspace.members.includes(userId.toString()) &&
        workspace.owner !== userId.toString()
    ) {
        console.log(userId)
        dispatchError(OPERATION_NOT_ALLOWED)
    }
    return workspace
}

export const updateWorkspace = async (
    id: string,
    body: WorkspaceUpdate,
    userId: string
) => {
    const workspace = await workspaceRepository.findById(id)
    if (!workspace) {
        dispatchError(ITEM_NOT_FOUND)
    } else if (
        !workspace.members.includes(userId.toString()) &&
        workspace.owner !== userId.toString()
    ) {
        dispatchError(OPERATION_NOT_ALLOWED)
    } else {
        await workspaceRepository.update(id, body)
    }
}

export const deleteWorkspace = async (id: string, userId: string) => {
    const workspace = await workspaceRepository.findById(id)
    if (!workspace) {
        dispatchError(ITEM_NOT_FOUND)
    } else if (workspace.owner !== userId.toString()) {
        dispatchError(OPERATION_NOT_ALLOWED)
    } else {
        await workspaceRepository.delete(id)
    }
}
