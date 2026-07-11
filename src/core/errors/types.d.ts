export type AppError = {
    code: string
    message: string
    status: number
    errors?: Record<string, string>
}
