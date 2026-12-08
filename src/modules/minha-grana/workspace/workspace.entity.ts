import { z } from 'zod'
import {
    WorkspaceCreateSchema,
    WorkspaceUpdateSchema
} from './workspace.schema'

export interface Workspace {
    _id: string
    code: string
    owner: string
    name?: string
    description?: string
    members: string[]
    categories: string[]
    createdAt?: Date
    updatedAt?: Date
}

export interface WorkspaceDTO {
    _id: string
    code: string
    owner: string
    name?: string
    description?: string
    members: string[]
    categories: string[]
    createdAt?: Date
    updatedAt?: Date
}

export interface WorkspaceCreateBody
    extends z.input<typeof WorkspaceCreateSchema> {}
export interface WorkspaceCreate extends WorkspaceCreateBody {
    owner: string
    code: string
}
export interface WorkspaceUpdate
    extends z.input<typeof WorkspaceUpdateSchema> {}

export function toWorkspaceDTO(workspace: Workspace): WorkspaceDTO {
    return {
        _id: workspace._id,
        code: workspace.code,
        owner: workspace.owner,
        name: workspace.name,
        description: workspace.description,
        members: workspace.members,
        categories: workspace.categories,
        createdAt: workspace.createdAt,
        updatedAt: workspace.updatedAt
    }
}
