import Navbar from "@/components/navbar/Navbar";
import HeroBag from "@/components/shared/HeroBag";

// Login and Register: navbar, yellow page, no footer
// each page gives the words and the form: stacked, then side by side on xl
export default function AuthLayout({ children }: LayoutProps<"/">) {
    return (
        <>
            <Navbar />
            <main className="flex flex-col flex-1 bg-hero overflow-hidden">
                <div className="content-box relative flex flex-col flex-1 gap-7 pt-6 pb-8
                    md:gap-12 md:pt-14 md:pb-16 xl:flex-row xl:items-start xl:pt-10 xl:pb-24">
                    {/* bag under the words, cut off at the bottom; mt-auto keeps it on the floor of tall screens */}
                    <div className="hidden absolute top-91 bottom-0 left-0
                        xl:flex xl:flex-col">
                        <HeroBag hasFolds={false} className="shrink-0 w-135 mt-auto" />
                    </div>

                    {children}
                </div>
            </main>
        </>
    )
}
