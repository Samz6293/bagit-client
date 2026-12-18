"use client";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { formatPrice } from "@/lib/price";
import { Category } from "@/types/category";

const maxWeight = 1000;

export default function CostCalculator({ className, categories }: { className?: string, categories: Category[] }) {
    const [category, setCategory] = useState(categories[0]);
    // a string, so the field can be empty while typing
    const [weight, setWeight] = useState("12");

    const kg = Number(weight);

    const handleCategory = (id: string | null) => {
        const picked = categories.find((category) => category._id === id);
        if (picked) setCategory(picked);
    };

    // ignore anything below 0 or above the limit
    const handleWeight = (value: string) => {
        if (Number(value) >= 0 && Number(value) <= maxWeight) setWeight(value);
    };

    return (
        <div className={`flex flex-col gap-6.5 bg-card p-6 rounded-panel
            ${className}
            md:p-10`}>
            {/* waste type */}
            <div className="flex flex-col gap-2.5">
                <Label htmlFor="waste-type">Waste type</Label>
                {/* items tells the closed select which name to show for the picked id */}
                <Select value={category._id} onValueChange={handleCategory}
                    items={categories.map((category) => ({ value: category._id, label: category.name }))}>
                    <SelectTrigger id="waste-type" className="w-full">
                        <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                        {categories.map((category) =>
                            <SelectItem key={category._id} value={category._id}>{category.name}</SelectItem>
                        )}
                    </SelectContent>
                </Select>
            </div>

            {/* weight */}
            <div className="flex flex-col gap-2.5">
                <Label htmlFor="weight">Weight in kg</Label>
                <Input id="weight" type="number" min={0} max={maxWeight} step="any" value={weight} onChange={(e) => handleWeight(e.target.value)} />
            </div>

            {/* sum + price */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2" aria-live="polite">
                {/* &nbsp; keeps "$0.40 per kg" together when the sum wraps on phones */}
                <p className="flex-1 text-lg leading-5.5 text-muted-foreground">
                    {kg} kg at {formatPrice(category.pricePerKg)}&nbsp;per&nbsp;kg
                </p>
                <p className="price-total">{formatPrice(kg * category.pricePerKg)}</p>
            </div>
        </div>
    )
}
