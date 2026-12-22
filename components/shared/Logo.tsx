import Link from "next/link";

// bag + "Bagit"; both take the text colour, so the footer can pass "text-sun"
// onClick lets the open menu close itself when the logo is clicked
// wordClassName: classes for the word alone, so the dashboard bar can hide it on the narrowest phones
export default function Logo({ className = "text-primary", wordClassName = "", onClick }: { className?: string, wordClassName?: string, onClick?: () => void }) {
    return (
        <Link href="/" onClick={onClick} aria-label="Bagit, home" className={`flex items-center gap-2.5 ${className}`}>
            <svg viewBox="0 0 34 41" className="w-8.5 h-10.25 fill-current" aria-hidden="true">
                <path d="M15.054 10.503C10.188 11.866 3.182 16.537 0.651 25.879C-1.489 34.248 1.819 39.697 8.047 40.476C13.886 41.157 20.114 41.157 25.953 40.476C32.181 39.697 35.489 34.248 33.349 25.879C30.818 16.537 23.812 11.866 18.946 10.503C23.033 9.141 27.704 5.638 26.731 1.94C25.758 -1.563 20.309 -0.201 17.779 5.054C17.26 6.092 16.74 6.092 16.221 5.054C13.691 -0.201 8.242 -1.563 7.269 1.94C6.296 5.638 10.967 9.141 15.054 10.503Z" />
            </svg>
            <span className={`text-4xl leading-none font-heading font-extrabold tracking-display ${wordClassName}`}>Bagit</span>
        </Link>
    )
}
