export default function WhatWeDo() {
    return (
        <section className="py-16
            md:py-21 xl:py-28">
            {/* heading on top, on the left on xl */}
            <div className="content-box flex flex-col gap-5.5
                md:gap-7 xl:flex-row xl:justify-between">
                <h2 className="heading-section
                    xl:w-90">
                    What we do
                </h2>

                {/* story: the gap between paragraphs is one empty line */}
                <div className="story-text flex flex-col gap-8
                    md:gap-9.25 xl:gap-10.5 xl:w-180">
                    <p>Most people don’t wake up wanting to recycle. They want the pile in the corner gone.</p>
                    <p>So that’s where we start. You tell us what you’ve got and we take it away. Then we sort it, and we show you what happened to it.</p>
                </div>
            </div>
        </section>
    )
}
