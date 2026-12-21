// the bag outline; RequestSentPopup draws it too
export const bag = "M81.467 56.839C55.136 64.212 17.218 89.489 3.525 140.044C-8.061 185.332 9.845 214.822 43.55 219.035C75.148 222.722 108.852 222.722 140.45 219.035C174.155 214.822 192.061 185.332 180.475 140.044C166.782 89.489 128.864 64.212 102.533 56.839C124.651 49.467 149.93 30.509 144.663 10.497C139.397 -8.461 109.906 -1.088 96.213 27.349C93.404 32.966 90.596 32.966 87.787 27.349C74.094 -1.088 44.603 -8.461 39.337 10.497C34.07 30.509 59.349 49.467 81.467 56.839Z";
const exclamationMark = "M84.863 56.54L97.678 56.54L101.418 5.72L81.013 5.72ZM91.188 82.72C97.293 82.72 102.133 77.88 102.133 71.885C102.133 65.835 97.293 60.94 91.188 60.94C85.248 60.94 80.353 65.835 80.353 71.885C80.353 77.88 85.303 82.72 91.188 82.72Z";

// server down: a full bag with "!". no categories: only the bag's dashed outline
export default function MessageBag({ isServerDown, className }: { isServerDown: boolean, className?: string }) {
    return (
        <svg viewBox="0 0 240 240" className={className} aria-hidden="true">
            {isServerDown ?
                <>
                    <path transform="translate(28 10)" className="fill-primary" d={bag} />
                    <path transform="translate(28 106)" className="fill-primary-foreground" d={exclamationMark} />
                </>
                :
                <path transform="translate(28 10)" className="fill-none stroke-primary" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="16 13" d={bag} />
            }
        </svg>
    )
}
