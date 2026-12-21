"use client";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export interface SelectOption {
    value: string
    label: string
}

// the dashboard's select: same label and size as DashboardField
// used by the list filters, the popups' Status and Request Pickup
// value null shows the placeholder until something is picked ("Choose your area")
// error: give it (even "") to add DashboardField's message line, so the select lines up with fields beside it
export default function DashboardSelect({ label, id, value, onValueChange, options, placeholder, error, className }: { label: string, id: string, value: string | null, onValueChange: (value: string) => void, options: SelectOption[], placeholder?: string, error?: string, className?: string }) {
    return (
        <div className={className}>
            <label htmlFor={id} className="dashboard-label block font-bold">{label}</label>

            {/* items tells the closed select which label to show for the picked value
                Base UI can send null (nothing picked); our selects can't be emptied again, so null is skipped */}
            <Select value={value} onValueChange={(picked) => picked !== null && onValueChange(picked)} items={options}>
                <SelectTrigger id={id} size="dashboard" aria-invalid={!!error} aria-describedby={error !== undefined ? `${id}-message` : undefined} className="w-full mt-2">
                    <SelectValue placeholder={placeholder} />
                </SelectTrigger>
                <SelectContent>
                    {options.map((option) =>
                        <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>
                    )}
                </SelectContent>
            </Select>

            {/* the same always-there message line as DashboardField */}
            {error !== undefined &&
                <p id={`${id}-message`} className="min-h-5.5 mt-2 text-destructive leading-5.5 font-semibold">{error}</p>
            }
        </div>
    )
}
