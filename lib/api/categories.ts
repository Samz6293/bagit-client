import { Category } from "@/types/category";

// the only source of categories: every page, section and the footer read them from here
// active categories only: the server filters out inactive ones
export async function getActiveCategories(): Promise<Category[]> {
    // TODO: fetch from the server (`${baseurl}/categories?active=true`) once it exists, then delete public/categories/
    return [
        {
            _id: "plastic",
            name: "Plastic",
            description: "Drink bottles, food tubs, bags and wrap.",
            image: "/categories/plastic.svg",
            pricePerKg: 0.5,
            becomes: "Melted into pipes, crates and new bottles.",
            impact: "Less ends up in rivers and the sea.",
        },
        {
            _id: "paper",
            name: "Paper",
            description: "Newspapers, boxes, old books and drink cartons.",
            image: "/categories/paper.svg",
            pricePerKg: 0.4,
            becomes: "Pressed into new paper and boxes.",
            impact: "Fewer trees get cut down.",
        },
        {
            _id: "glass",
            name: "Glass",
            description: "Jars and bottles. Broken is fine, just wrap it.",
            image: "/categories/glass.svg",
            pricePerKg: 0.2,
            becomes: "Melted into new jars, again and again.",
            impact: "Less sand gets dug up.",
        },
        {
            _id: "metal",
            name: "Metal",
            description: "Cans, tins, foil and worn-out pots and pans.",
            image: "/categories/metal.svg",
            pricePerKg: 0.9,
            becomes: "Melted into new cans, tools and car parts.",
            impact: "Far less energy than mining new metal.",
        },
    ];
}
