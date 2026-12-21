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
