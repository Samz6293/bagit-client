// yellow top of a page: it continues the navbar's background
export default function PageTop({ heading, intro }: { heading: string, intro: string }) {
    return (
        <section className="bg-hero">
            <div className="content-box flex flex-col gap-4 pt-7 pb-12
                md:gap-5 md:pt-11 md:pb-16 xl:pt-16 xl:pb-22">
                <h1 className="heading-page">{heading}</h1>
                <p className="page-intro">{intro}</p>
            </div>
        </section>
    )
}
