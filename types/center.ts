// one recycling center, where operators take the sorted waste
export interface Center {
    _id: string
    name: string
    address: string
    isActive: boolean   // only active centers can be picked when recording recycling
}

// what the add and edit popup sends: a center without its _id
export type CenterInput = Omit<Center, "_id">

// what the Admin's list gets: the center plus what was recycled there
export interface CenterWithTotals extends Center {
    recycledKg: number
    requestCount: number    // how many requests' recycling went there; above 0, it can't be deleted
}
