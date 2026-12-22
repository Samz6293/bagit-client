import { bag } from "@/components/shared/MessageBag";

// the full bag with a tick, for "BG-1031 is paid"; the same size and place as MessageBag's bags
export default function PaidBag({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 240 240" className={className} aria-hidden="true">
            <path transform="translate(28 10)" className="fill-primary" d={bag} />
            <path className="fill-none stroke-primary-foreground" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" d="M88 156 L110 178 L154 132" />
        </svg>
    )
}
