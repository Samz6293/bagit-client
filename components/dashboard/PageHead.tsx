// heading + intro at the top of every dashboard page
// heading is a ReactNode, not a string, so the overviews can put <FirstName /> inside it
// action: the Admin lists' button on the right ("Add Area"); it wraps below the words when there isn't room
export default function PageHead({ heading, intro, action }: { heading: React.ReactNode, intro: string, action?: React.ReactNode }) {
    return (
        <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-4">
            {/* basis-96: below 384 wide the words take the whole row, so the button drops under them */}
            <div className="grow basis-96">
                {/* wrap-anywhere breaks a very long name instead of widening the page */}
                <h1 className="heading-dashboard wrap-anywhere">{heading}</h1>
                <p className="mt-2 text-xl leading-7.5 text-muted-foreground">{intro}</p>
            </div>
            {action}
        </div>
    )
}
