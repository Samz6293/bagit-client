// what happened to one try at paying; PENDING while Stripe's page is open
// the list only shows PAID and FAILED: an open or left page moved no money
export type PaymentRecordStatus = "PENDING" | "PAID" | "FAILED" | "CANCELLED" | "REFUNDED"

// one payment, as GET /payments/mine and /payments/session/:id send it
export interface Payment {
    _id: string
    requestId: string
    requestNumber: string           // "BG-1031"
    amount: number                  // dollars, the request's final price
    description: string             // "5 kg of plastic and 3 kg of metal"
    stripePaymentIntentId: string   // the transaction id, "" until a card was tried
    status: PaymentRecordStatus
    method: string                  // "Visa card", "" until a card was tried
    createdAt: string
    paidAt?: string                 // only when PAID
}
