// heading + intro at the top of every dashboard page
// heading is a ReactNode, not a string, so the overviews can put <FirstName /> inside it
export default function PageHead({ heading, intro }: { heading: React.ReactNode, intro: string }) {
    return (
        <div>
            {/* wrap-anywhere breaks a very long name instead of widening the page */}
            <h1 className="heading-dashboard wrap-anywhere">{heading}</h1>
            <p className="mt-2 text-xl leading-7.5 text-muted-foreground">{intro}</p>
        </div>
    )
}
