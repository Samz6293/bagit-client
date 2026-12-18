// the step-*.svg drawings as one component: the bag is the same in all five, only the icon changes
// the bag takes primary (green in light, yellow in dark), the icon takes hero, like HeroBag
export default function StepBag({ icon, iconPosition, iconLine, className }: { icon: string, iconPosition: string, iconLine: number, className?: string }) {
    return (
        <svg viewBox="0 0 120 146" className={className} aria-hidden="true">
            <path transform="translate(0.118 2.062)" className="fill-primary" d="M52.582 36.738C35.582 41.438 11.082 57.738 2.282 90.438C-5.218 119.638 6.382 138.738 28.082 141.438C48.482 143.838 70.282 143.838 90.682 141.438C112.382 138.738 123.982 119.638 116.482 90.438C107.682 57.738 83.182 41.438 66.182 36.738C80.482 31.938 96.782 19.738 93.382 6.738C89.982 -5.462 70.982 -0.662 62.082 17.638C60.282 21.305 58.482 21.305 56.682 17.638C47.782 -0.662 28.782 -5.462 25.382 6.738C21.982 19.738 38.282 31.938 52.582 36.738Z" />
            <path transform={iconPosition} className="fill-none stroke-hero" strokeWidth={iconLine} strokeLinecap="round" strokeLinejoin="round" d={icon} />
        </svg>
    )
}
