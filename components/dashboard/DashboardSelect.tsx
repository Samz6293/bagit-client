"use client";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export interface SelectOption {
    value: string
    label: string
}

// the dashboard's select: same label and size as DashboardField, without the message line
// used by the list filters and the popups' Status
export default function DashboardSelect({ label, id, value, onValueChange, options, className }: { label: string, id: string, value: string, onValueChange: (value: string) => void, options: SelectOption[], className?: string }) {
    return (
        <div className={className}>
            <label htmlFor={id} className="dashboard-label block font-bold">{label}</label>

            {/* items tells the closed select which label to show for the picked value
                a select always has a value here, so "?? value" only keeps TypeScript happy about Base UI's null */}
            <Select value={value} onValueChange={(picked) => onValueChange(picked ?? value)} items={options}>
                <SelectTrigger id={id} size="dashboard" className="w-full mt-2">
                    <SelectValue />
                </SelectTrigger>
                <SelectContent>
                    {options.map((option) =>
                        <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>
                    )}
                </SelectContent>
            </Select>
        </div>
    )
}
