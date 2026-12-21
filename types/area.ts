// one collection area, as the server sends it
export interface Area {
    _id: string
    name: string
    city: string            // city or district
    description: string
    isActive: boolean       // only active areas can be picked in a new request
}

// what the add and edit popup sends: an area without its _id
export type AreaInput = Omit<Area, "_id">

// what the Admin's list gets: the area plus how much it was used
export interface AreaWithCounts extends Area {
    requestCount: number
    collectedKg: number
}
