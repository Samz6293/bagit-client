import { RequestStatus } from "@/types/request";

// one name and its kg, for Waste by type, Waste by area and Recycled at each center
export interface KgRow {
    name: string
    kg: number
}

// everything the Admin's overview shows, as GET /stats/admin sends it
export interface AdminStats {
    totals: {
        customers: number
        operators: number
        requests: number
        pending: number         // REQUESTED, waiting for the Admin
        scheduled: number
        completed: number
        collectedKg: number
        recycledKg: number
        notRecycledKg: number
        revenue: number         // paid money only
    }
    months: string[]            // the last six, oldest first: "2026-07" … "2026-12"
    requestsByMonth: number[]   // one number per month above
    wasteByMonth: number[]
    revenueByMonth: number[]
    byCategory: KgRow[]
    byArea: KgRow[]
    byCenter: KgRow[]
    byStatus: { status: RequestStatus, count: number }[]
    newest: { _id: string, requestNumber: string, customerName: string, createdAt: string, status: RequestStatus, kg: number }[]
}

// everything the Operator's overview shows, as GET /stats/operator sends it: their own jobs only
export interface OperatorStats {
    totals: {
        assigned: number        // every job but the cancelled ones
        new: number             // APPROVED, waiting for a date
        scheduled: number
        collected: number       // collected and not completed yet
        completed: number
        collectedKg: number
    }
    months: string[]            // the last six, oldest first
    pickupsByMonth: number[]    // by the day each was collected
    wasteByMonth: number[]
    byCategory: KgRow[]
    latest: { _id: string, requestNumber: string, customerName: string, address: string, pickupDate: string, status: RequestStatus, kg: number }[]
}

// everything the Customer's overview shows, as GET /stats/customer sends it: their own requests only
export interface CustomerStats {
    totals: {
        requests: number
        pending: number         // REQUESTED or APPROVED: no pickup date yet
        scheduled: number
        completed: number
        collectedKg: number
        paid: number            // money Stripe confirmed only
    }
    byStatus: { status: RequestStatus, count: number }[]
    recent: { _id: string, requestNumber: string, kinds: string[], createdAt: string, status: RequestStatus, kg: number }[]
    toPay: { _id: string, requestNumber: string, finalFee: number, kg: number } | null   // the oldest one waiting for a payment
}
