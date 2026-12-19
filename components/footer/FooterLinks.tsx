import Link from "next/link";
import { FooterColumn } from "@/types/nav";

// one footer column: a title and its links
export default function FooterLinks({ column }: { column: FooterColumn }) {
    return (
        <div>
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
    )
}
