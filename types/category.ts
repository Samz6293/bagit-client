// one waste category, as the server will send it
export interface Category {
    _id: string
    name: string
    description: string
    image: string
    pricePerKg: number
    becomes?: string    // what it's recycled into
    impact?: string     // why that helps
}
