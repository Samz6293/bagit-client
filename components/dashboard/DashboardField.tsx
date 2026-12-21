import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

// the dashboard's smaller field: label + input + one line for an error or a note
// isLocked shows a value that can't be changed (the email): tinted, and readOnly so it can still be selected and copied
// isLong makes it a text box for a few lines (an area's short description)
// note is quiet help text in the message line; an error takes its place
// value + onChange: for a form that shows what's typed somewhere else as you type (Request Pickup's summary); leave them out to use defaultValue
// inputMode "decimal" gives phones the number keyboard with a dot
export default function DashboardField({ label, name, type = "text", autoComplete, inputMode, defaultValue, value, onChange, error, note, isLocked = false, isLong = false, className }: { label: string, name: string, type?: string, autoComplete?: string, inputMode?: "text" | "decimal", defaultValue?: string, value?: string, onChange?: (value: string) => void, error?: string, note?: string, isLocked?: boolean, isLong?: boolean, className?: string }) {
    return (
        <div className={className}>
            {/* a plain label: shadcn's Label sets text-lg, which wins over our smaller dashboard-label */}
            <label htmlFor={name} className="dashboard-label block font-bold">{label}</label>

            {/* aria-invalid turns the border red; aria-describedby links the message to the field */}
            {isLong ?
                <Textarea id={name} name={name} defaultValue={defaultValue} value={value} onChange={(e) => onChange?.(e.target.value)}
                    aria-invalid={!!error} aria-describedby={`${name}-message`}
                    className="h-26 mt-2 px-4.5 py-3.5 text-lg leading-6.5" />
                :
                <Input id={name} name={name} type={type} autoComplete={autoComplete} inputMode={inputMode} defaultValue={defaultValue} readOnly={isLocked}
                    value={value} onChange={(e) => onChange?.(e.target.value)}
                    aria-invalid={!!error} aria-describedby={`${name}-message`}
                    className={`h-14 mt-2 px-4.5 text-lg leading-6
                        ${isLocked && "bg-card"}`} />
            }

            {/* always here, even when empty: min-h-5.5 is one line, so the form doesn't move when a message appears */}
            <p id={`${name}-message`} className={`min-h-5.5 mt-2
                ${error ? "text-destructive leading-5.5 font-semibold" : "card-text text-muted-foreground"}`}>
                {error || note}
            </p>
        </div>
    )
}
