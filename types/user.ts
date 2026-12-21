export type Role = "customer" | "operator" | "admin"

// what the profile form shows; phone and address are empty for someone who joined with Google, image until they add a photo
export interface Profile {
    name: string
    email: string
    phone?: string | null
    address?: string | null
    image?: string | null
}
