import Link from "next/link";
import Logo from "@/components/shared/Logo";
import { getActiveCategories } from "@/lib/api/categories";
import { getFooterColumns, legalLinks } from "@/lib/navlinks";

// TODO: wrap in <Suspense> when the real fetch replaces the mock
export default async function Footer() {
    const footerColumns = getFooterColumns(await getActiveCategories());

    return (
        <footer className="bg-band text-band-muted pt-14
            md:pt-16 xl:pt-20">
            <div className="content-box">
                {/* logo + sentence (left on xl), then the columns */}
                <div className="flex flex-col gap-11
                    xl:flex-row xl:justify-between xl:gap-0">
                    <div className="xl:w-126">
                        <Logo className="text-sun" />
                        <p className="mt-5 text-lg leading-7">
                            The easy way to get rid of waste at home, and know it’s dealt with properly.
                        </p>
                    </div>

                    {/* 2x2 on mobile, one row spread across the width from md, packed to the right on xl */}
                    <div className="grid grid-cols-fit-2 justify-between gap-x-5 gap-y-8
                        md:flex xl:justify-start xl:gap-16">
                        {footerColumns.map((column) =>
                            <div key={column.title}>
                                <h4 className="text-band-foreground text-lg leading-5.5 font-bold">{column.title}</h4>
                                <ul className="mt-3">
                                    {column.links.map((link) =>
                                        <li key={link.label}>
                                            {/* wrap-anywhere: below ~300px the email may break, instead of pushing the page sideways */}
                                            <Link href={link.href} className="text-lg leading-8.5 wrap-anywhere
                                                hover:text-band-foreground">
                                                {link.label}
                                            </Link>
                                        </li>
                                    )}
                                </ul>
                            </div>
                        )}
                    </div>
                </div>

                {/* copyright + legal links: stacked on mobile, one row from md */}
                <div className="flex flex-col gap-3 border-t border-band-border mt-10 pt-7 pb-8 text-base leading-5
                    md:flex-row md:justify-between md:mt-12 md:pb-9 xl:mt-16 xl:pb-10">
                    <p>© 2026 Bagit. All rights reserved.</p>
                    {/* flex-wrap moves a link to the next line instead of squeezing it onto two */}
                    <div className="flex flex-wrap gap-x-6 gap-y-2">
                        {legalLinks.map((link) =>
                            <Link key={link.href} href={link.href} className="hover:text-band-foreground">
                                {link.label}
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </footer>
    )
}
