// hero-bag.svg as a component, so its colours follow the theme:
// the bag takes primary (green in light, yellow in dark), the folds take hero
// the Login and Register pages use it without the folds, the error pages with a number instead
export default function HeroBag({ hasFolds = true, number, className }: { hasFolds?: boolean, number?: string, className?: string }) {
    return (
        <svg viewBox="0 0 580 700" className={className} aria-hidden="true">
            <path className="fill-primary" d="M256.799 179.175C173.797 202.415 54.274 282.098 11.112 441.462C-25.409 584.226 31.033 677.188 137.276 690.469C236.879 702.089 343.121 702.089 442.724 690.469C548.967 677.188 605.409 584.226 568.888 441.462C525.726 282.098 406.203 202.415 323.201 179.175C392.923 155.934 472.605 96.173 456.005 33.091C439.404 -26.671 346.442 -3.43 303.28 86.212C294.427 103.919 285.573 103.919 276.72 86.212C233.558 -3.43 140.596 -26.671 123.995 33.091C107.395 96.173 187.077 155.934 256.799 179.175Z" />
            {hasFolds && <path transform="translate(205 245)" className="fill-none stroke-hero" strokeWidth="11" strokeLinecap="round" d="M59.192 0C32.885 39.462 9.865 78.923 0 131.538M85.5 6.577L85.5 105.231M111.808 0C138.115 39.462 161.135 78.923 171 131.538" />}
            {/* part of the drawing, so it grows and shrinks with the bag; textAnchor centres it on x */}
            {number && <text x="290" y="512" textAnchor="middle" fontSize="216" className="fill-primary-foreground font-heading font-extrabold tracking-display">{number}</text>}
        </svg>
    )
}
