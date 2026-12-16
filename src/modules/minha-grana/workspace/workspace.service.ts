import { Types } from 'mongoose'
import { dispatchError } from '@/shared/handlers/error-handler'
import { QueryOptions } from '@/shared/utils/query-parser'
import {
    ITEM_NOT_FOUND,
    OPERATION_NOT_ALLOWED
} from '@/shared/constants/errors'
import { WorkspaceCreate, WorkspaceUpdate } from './workspace.entity'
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

const getWorkspaceMember = (
    workspace: NonNullable<
        Awaited<ReturnType<typeof workspaceRepository.findById>>
    >,
    userId: string
) => workspace.members.find((member) => member.userId.toString() === userId)

export const createWorkspace = async (
    body: {
        name: string
        members: Array<{ userId: string; role: 'owner' | 'editor' | 'viewer' }>
        categories: WorkspaceCreate['categories']
        paymentMethods: WorkspaceCreate['paymentMethods']
        settings: WorkspaceCreate['settings']
    },
    userId: string
) => {
    const code = generateWorkspaceCode()
    const members = body.members.map((member) => ({
        ...member,
        userId: new Types.ObjectId(member.userId)
    }))

    const ownerIndex = members.findIndex((member) => member.role === 'owner')
    if (ownerIndex === -1) {
        members.unshift({
            userId: new Types.ObjectId(userId),
            role: 'owner'
        })
    }

    return workspaceRepository.create({ ...body, members, code })
}

export const findWorkspaces = async (options: QueryOptions, userId: string) => {
    const workspaces = await workspaceRepository.readAll(
        { 'members.userId': userId },
        options
    )
    return { workspaces }
}

export const findById = async (id: string, userId: string) => {
    const workspace = await workspaceRepository.findById(id)
    if (!workspace) return dispatchError(ITEM_NOT_FOUND)

    console.log(workspace, userId)

    if (!getWorkspaceMember(workspace, userId)) {
        dispatchError(OPERATION_NOT_ALLOWED)
    }
    return workspace
}

export const findByUserId = async (userId: string) => {
    const workspace = await workspaceRepository.findByUserId(userId)
    if (!workspace) dispatchError(ITEM_NOT_FOUND)
    return workspace
}

export const updateWorkspace = async (
    id: string,
    body: WorkspaceUpdate,
    userId: string
) => {
    const workspace = await workspaceRepository.findById(id)
    if (!workspace) return dispatchError(ITEM_NOT_FOUND)

    const member = getWorkspaceMember(workspace, userId)
    if (!member || member.role === 'viewer') {
        dispatchError(OPERATION_NOT_ALLOWED)
    }
    await workspaceRepository.update(id, body)
}

export const deleteWorkspace = async (id: string, userId: string) => {
    const workspace = await workspaceRepository.findById(id)
    if (!workspace) return dispatchError(ITEM_NOT_FOUND)

    const member = getWorkspaceMember(workspace, userId)
    if (!member || member.role !== 'owner') {
        dispatchError(OPERATION_NOT_ALLOWED)
    }
    await workspaceRepository.delete(id)
}
