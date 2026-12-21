import { Button } from "@/components/ui/button";

// the message that takes a list's place: nothing matches the filters, nothing there yet, or it didn't load
// button is optional: "Clear Filters", "Try Again"
export default function ListMessage({ heading, text, button }: { heading: string, text: string, button?: { label: string, onClick: () => void } }) {
    return (
        <div className="flex flex-col items-center gap-3.5 py-10 text-center">
            <h3 className="list-message-title">{heading}</h3>
            <p className="list-message-text text-muted-foreground">{text}</p>
            {button && <Button variant="outline" onClick={button.onClick}>{button.label}</Button>}
        </div>
    )
}
