// one waste category, as the server will send it
export interface Category {
    _id: string
    name: string
    description: string
    examples: string[]  // what we accept, such as "Jam jars"
    image: string
    pricePerKg: number
    becomes?: string    // what it's recycled into
    impact?: string     // why that helps
    isActive: boolean   // the public list only has active ones; the Admin's has both
}

// what the Admin's add and edit popup sends: a category without its _id
export type CategoryInput = Omit<Category, "_id">

// what the Admin's list gets: the category plus how many requests picked it
export interface CategoryWithCount extends Category {
    requestCount: number
}
