// yellow top of a legal page: smaller spacing than PageTop, and heading-plain
export default function LegalTop({ heading, intro }: { heading: string, intro: string }) {
    return (
        <section className="bg-hero">
            <div className="content-box flex flex-col gap-3 pt-7 pb-10
                md:gap-4 md:pt-12 md:pb-14 xl:pt-16 xl:pb-18">
                <h1 className="heading-plain">{heading}</h1>
                <p className="page-intro">{intro}</p>
            </div>
        </section>
    )
}
