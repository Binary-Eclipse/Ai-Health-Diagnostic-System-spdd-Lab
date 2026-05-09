import { createAuthClient } from "better-auth/react"
export const authClient = createAuthClient({
    baseURL: process.env.NEXT_PUBLIC_APP_URL || undefined // Fallback to relative path in production
})

export const { signIn, signUp, useSession } = createAuthClient()