// heading + intro of the Login and Register pages
// text-balance splits wrapped lines evenly, so no word is left alone on phones
export default function AuthWords({ heading, intro }: { heading: string, intro: string }) {
    return (
        <div className="flex flex-col gap-2
            md:gap-4 xl:flex-1 xl:gap-6">
            <h1 className="heading-plain text-balance">{heading}</h1>
            <p className="page-intro text-balance">{intro}</p>
        </div>
    )
}
