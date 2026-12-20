import Navbar from "@/components/navbar/Navbar";
import HeroBag from "@/components/shared/HeroBag";

// a whole error page: navbar, words, and a bag with the number on it
// children are the buttons
export default function ErrorPage({ number, heading, text, children }: { number: string, heading: string, text: string, children: React.ReactNode }) {
    return (
        <>
            <Navbar />
            <main className="flex flex-col flex-1 bg-hero overflow-hidden">
                <div className="content-box relative flex flex-col flex-1
                    xl:min-h-160">
                    {/* words + buttons; the minimum height starts the bag at the same place on every error page */}
                    <div className="min-h-108 pt-6 pb-8
                        md:min-h-104 md:pt-10 xl:w-134 xl:min-h-0 xl:pt-22">
                        <h1 className="heading-error">{heading}</h1>
                        <p className="page-intro mt-3
                            md:mt-4 xl:mt-5">
                            {text}
                        </p>
                        <div className="flex flex-col gap-3 mt-6
                            md:flex-row md:gap-4 md:mt-7 xl:mt-9">
                            {children}
                        </div>
                    </div>

                    {/* bag: under the words, on the right from xl, cut off at the bottom of the screen */}
                    {/* the minimum height keeps the number visible on short screens */}
                    <div className="relative flex-1 min-h-80
                        md:min-h-130 xl:absolute xl:top-12 xl:bottom-0 xl:-right-9 xl:w-148 xl:min-h-0">
                        {/* absolute, so the bag's own height doesn't make the page longer; mt-auto keeps it on the floor of tall screens */}
                        <div className="absolute inset-0 flex flex-col items-center">
                            <HeroBag hasFolds={false} number={number} className="shrink-0 w-77.5 max-w-full mt-auto
                                md:w-125 xl:w-148" />
                        </div>
                    </div>
                </div>
            </main>
        </>
    )
}
