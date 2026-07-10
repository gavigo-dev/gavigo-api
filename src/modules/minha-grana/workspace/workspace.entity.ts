import { z } from 'zod'
import {
    WorkspaceCreateSchema,
    WorkspaceUpdateSchema
} from './workspace.schema'

export interface Workspace {
    _id: string
    createdAt?: Date
    updatedAt?: Date
    authorId: string

    code: string
    name: string
    description?: string
    members: string[]
    categories: Array<{
        id: string
        name: string
        icon?: string
        color?: string
        description?: string
    }>
}

export interface WorkspaceDTO {
    _id: string
    createdAt?: Date
    updatedAt?: Date

    code: string
    name: string
    description?: string
    members: string[]
    categories: Array<{
        id: string
        name: string
        icon?: string
        color?: string
        description?: string
    }>
}

export interface WorkspaceCreate
    extends z.input<typeof WorkspaceCreateSchema> {}
export interface WorkspaceUpdate
    extends z.input<typeof WorkspaceUpdateSchema> {}

export function toWorkspaceDTO(workspace: Workspace): WorkspaceDTO {
    return {
        _id: workspace._id,
        createdAt: workspace.createdAt,
        updatedAt: workspace.updatedAt,
        code: workspace.code,
        name: workspace.name,
        description: workspace.description,
        members: workspace.members,
        categories: workspace.categories
    }
}
