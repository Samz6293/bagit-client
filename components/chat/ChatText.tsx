import Link from "next/link";

// the only pages Bagit may link to; the server's controllers/ai.js has the same list
const pages = ["/waste-categories", "/services", "/about", "/register", "/login", "/dashboard/request-pickup", "/dashboard/requests", "/dashboard/payments"];

// [Request Waste Pickup](/dashboard/request-pickup): the label, then the address
// split() keeps the two () groups, so a line becomes [text, label, address, text, label, address, text...]
const linkPattern = /\[([^\]]+)\]\(([^)\s]+)\)/;

// Bagit's answer as the design shows it: short paragraphs 12 apart, "- " lines as a list, links bold and underlined
// a link to any other address shows as plain words, so an answer can never send someone off the site
export default function ChatText({ text, onLinkClick }: { text: string, onLinkClick: () => void }) {
    // Gemini sometimes marks bold with **; the design has no bold text in answers
    const lines = text.replaceAll("**", "").split("\n").map((line) => line.trim()).filter(Boolean);

    // lines next to each other that start with "- " go into one list
    const blocks: string[][] = [];
    for (const line of lines) {
        const last = blocks.at(-1);
        if (line.startsWith("- ") && last?.[0].startsWith("- ")) last.push(line);
        else blocks.push([line]);
    }

    function withLinks(line: string) {
        const parts = line.split(linkPattern);
        return parts.map((part, index) => {
            // every third part, from the second, is a label; the part after it is its address
            if (index % 3 === 0) return part;
            if (index % 3 === 2) return null;
            const href = parts[index + 1];
            if (!pages.includes(href)) return part;
            return (
                <Link key={index} href={href} onClick={onLinkClick} className="font-bold underline
                    hover:opacity-70">
                    {part}
                </Link>
            )
        });
    }

    return (
        <div className="flex flex-col gap-3">
            {blocks.map((block, index) =>
                block[0].startsWith("- ") ?
                    <ul key={index} className="flex flex-col gap-1 pl-5 list-disc">
                        {block.map((item, itemIndex) => <li key={itemIndex}>{withLinks(item.slice(2))}</li>)}
                    </ul>
                    :
                    <p key={index}>{withLinks(block[0])}</p>
            )}
        </div>
    )
}
