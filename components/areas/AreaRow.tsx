import ActiveTag from "@/components/dashboard/ActiveTag";
import { AreaWithCounts } from "@/types/area";

// one area in the Admin's list
// mobile: name block, then counts with the tag on their right, then Edit
// md and up: one row, and the middle wrapper gets md:contents, so counts and tag become columns of the row itself
export default function AreaRow({ area }: { area: AreaWithCounts }) {
    return (
        <li className="flex flex-col gap-2.5 border-t py-4
            md:flex-row md:items-center md:gap-3.5">
            {/* name, city, description */}
            <div className="flex flex-col gap-0.75 min-w-0
                md:flex-1">
                <p className="text-lg leading-6 font-bold wrap-anywhere">{area.name}</p>
                <p className="row-text text-muted-foreground">{area.city}</p>
                <p className="row-text text-muted-foreground">{area.description}</p>
            </div>

            {/* counts + tag */}
            {/* flex-wrap: on the narrowest phones the tag drops below the counts instead of squeezing them */}
            <div className="flex flex-wrap items-center justify-between gap-x-3.5 gap-y-2.5
                md:contents">
                <div className="flex flex-col gap-0.75
                    md:w-27.5 md:shrink-0">
                    <p className="row-text">
                        {area.requestCount === 0 ? "Never used" : `${area.requestCount.toLocaleString("en-US")} ${area.requestCount === 1 ? "request" : "requests"}`}
                    </p>
                    <p className="row-text text-muted-foreground">{area.collectedKg.toLocaleString("en-US")} kg</p>
                </div>
                <div className="flex justify-end
                    md:w-24 md:shrink-0 xl:w-41.5">
                    <ActiveTag isActive={area.isActive} />
                </div>
            </div>

            {/* TODO: open the edit popup */}
            <button type="button" className="self-start text-base leading-6 font-bold underline cursor-pointer
                md:self-center md:w-12 md:shrink-0 md:text-right xl:w-24">
                Edit
            </button>
        </li>
    )
}
