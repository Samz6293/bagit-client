import Link from "next/link";
import { LegalBlock } from "@/types/legal";

export default function LegalBody({ blocks }: { blocks: LegalBlock[] }) {
    return (
        <section className="pt-14 pb-18
            md:pt-18 md:pb-22 xl:pt-24 xl:pb-28">
            <div className="content-box xl:flex xl:justify-between">
                {/* on this page: xl only */}
                <nav aria-label="On this page" className="hidden
                    xl:flex xl:flex-col xl:items-start xl:w-90">
                    {blocks.map((block) =>
                        <Link key={block.id} href={`#${block.id}`} className="text-lg leading-10 font-semibold
                            hover:underline">
                            {block.title}
                        </Link>
                    )}
                </nav>

                {/* text */}
                <div className="flex flex-col gap-12
                    xl:w-180">
                    {blocks.map((block) =>
                        // scroll-mt: stops the jump a little earlier, so the sticky navbar doesn't cover the title
                        <div key={block.id} id={block.id} className="flex flex-col gap-3 scroll-mt-29">
                            <h2 className="text-4xl leading-9.5 font-heading font-bold tracking-title">{block.title}</h2>
                            <p className="text-lg leading-7.75 text-muted-foreground">{block.text}</p>
                        </div>
                    )}
                </div>
            </div>
        </section>
    )
}
