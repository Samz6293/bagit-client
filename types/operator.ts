import { RequestStatus } from "@/types/request";

// one job an operator still has to finish, for the details popup
export interface OperatorJob {
    _id: string
    requestNumber: string   // "BG-1047"
    customerName: string
    pickupDate: string      // "2026-12-21"
    status: RequestStatus
}

// one operator in the Admin's list, as GET /operators sends it
export interface Operator {
    _id: string
    name: string
    email: string
    phone: string
    image?: string          // their photo's imgbb link; missing until one is added
    isActive: boolean       // an inactive operator can't login or get new jobs
    jobCount: number        // every request they were given
    completedCount: number
    collectedKg: number
    openJobs: OperatorJob[] // assigned, but not finished yet
}

// what "Add an operator" sends
export interface OperatorInput {
    name: string
    email: string
    phone: string
    password: string
    image: string           // "" when there is no photo
}

// what "Edit Omar Aziz" sends; the email and password never change here
export type OperatorChanges = Omit<OperatorInput, "email" | "password">
