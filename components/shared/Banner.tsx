import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

// last section of the Services and About pages
export default function Banner() {
    return (
        <section className="section-y">
            {/* stacked on mobile, one row from md */}
            <div className="content-box flex flex-col items-start gap-6 bg-hero py-9 px-7 rounded-card
                md:flex-row md:items-center md:justify-between md:p-14 md:rounded-panel">
                {/* inline-block: when there's no room for one line, the second sentence moves down whole */}
                <h2 className="heading-banner">
                    Got a pile? <span className="inline-block">We’ll take&nbsp;it.</span>
                </h2>
                {/* max-w-full: the button is wider than the banner's inside on 320 phones */}
                <Link href="/dashboard/request-pickup" className={`max-w-full ${buttonVariants()}`}>
                    Request Waste Pickup
                </Link>
            </div>
        </section>
    )
}
