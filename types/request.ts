// every step a request can be at; labels and colours are in lib/status.ts
export type RequestStatus = "REQUESTED" | "APPROVED" | "SCHEDULED" | "COLLECTED" | "AWAITING_PAYMENT" | "PAID" | "COMPLETED" | "REJECTED" | "CANCELLED"

// one kind of waste while the customer fills in Request Pickup; the form keeps one per picked category
// weight is text, the way the input holds it, until the form is sent
export interface PickupLine {
    weight: string
    description: string
    image: string       // the photo's imgbb link, "" when there is none
    imageName: string   // "boxes.jpg", shown in the photo box
}

// what Request Pickup sends to POST /requests; the server adds prices, the number, the customer and the statuses
export interface RequestInput {
    items: {
        categoryId: string
        estimatedWeight: number
        description: string
        image: string
    }[]
    address: string
    areaId: string
    pickupDate: string      // "2026-12-24"
    timeSlot: string        // "10 am to 12 pm"
    instructions: string
}

// one request in My Requests: only the fields GET /requests/mine sends
export interface RequestListItem {
    _id: string
    requestNumber: string   // "BG-1042"
    items: { name: string, estimatedWeight: number }[]
    totalWeight?: number    // the kg the Operator weighed; missing until collection
    status: RequestStatus
    createdAt: string       // the date it was sent, as text: JSON has no dates
}

// the payment's own status, kept apart from the request's; labels and colours are in lib/status.ts
export type PaymentStatus = "UNPAID" | "PENDING" | "PAID" | "FAILED"

// one request with everything, as GET /requests/:id sends it, for Request Details
// the optional fields are saved later by the Admin and the Operator, so they are missing until then
export interface RequestDetails {
    _id: string
    requestNumber: string           // "BG-1042"
    customer: { id: string, name: string, email: string, phone: string }   // phone is "" for someone who joined with Google
    items: {
        categoryId: string
        name: string                // the category's name when the request was sent
        pricePerKg: number          // and its price then
        estimatedWeight: number     // the customer's guess, in kg
        actualWeight?: number       // what the Operator weighed
        description: string
        image: string
        sorting?: Sorting           // how the Operator sorted it, after payment
    }[]
    estimatedFee: number
    finalFee?: number               // weighed kg × each item's pricePerKg
    totalWeight?: number            // every kind's weighed kg added up
    address: string
    areaName: string
    pickupDate: string              // "2026-12-19"; the Operator may change it when scheduling
    timeSlot: string                // "10 am to 12 pm"
    instructions: string            // the customer's note, "" when there is none
    status: RequestStatus
    paymentStatus: PaymentStatus
    history: { status: RequestStatus, at: string }[]   // one entry per status change, for Progress
    operator?: { id: string, name: string, phone: string }
    rejectReason?: string
    operatorNote?: string
    collectedDate?: string          // "2026-12-19", the day the Operator collected it
    proofImage?: string             // the Operator's photo of the pickup, "" when there is none
    recycling?: {
        recycledWeight: number
        centerName: string
        notRecycledWeight: number
        notRecycledReason: string
    }
    createdAt: string
}

// how one kind of waste was sorted after payment; PENDING until its two weights add up to the weighed kg
export interface Sorting {
    recycledWeight: number
    notRecycledWeight: number
    centerName: string              // "" when no center was picked
    note: string
    status: "PENDING" | "PROCESSED"
}
