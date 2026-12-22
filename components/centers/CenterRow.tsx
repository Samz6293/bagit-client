import ActiveTag from "@/components/dashboard/ActiveTag";
import { CenterWithTotals } from "@/types/center";

// one center in the Admin's list; laid out like AreaRow
export default function CenterRow({ center, onEdit }: { center: CenterWithTotals, onEdit: () => void }) {
    return (
        <li className="flex flex-col gap-2.5 border-t py-4
            md:flex-row md:items-center md:gap-3.5">
            {/* name + address */}
            <div className="flex flex-col gap-0.75 min-w-0
                md:flex-1">
                <p className="text-lg leading-6 font-bold wrap-anywhere">{center.name}</p>
                <p className="row-text text-muted-foreground wrap-anywhere">{center.address}</p>
            </div>

            {/* kg + tag */}
            <div className="flex flex-wrap items-center justify-between gap-x-3.5 gap-y-2.5
                md:contents">
                <div className="flex flex-col gap-0.75
                    md:w-27.5 md:shrink-0">
                    {center.requestCount === 0 ?
                        <>
                            <p className="row-text">Never used</p>
                            <p className="row-text text-muted-foreground">0 kg</p>
                        </>
                        :
                        <>
                            <p className="row-text">{center.recycledKg.toLocaleString("en-US")} kg</p>
                            <p className="row-text text-muted-foreground">recycled</p>
                        </>
                    }
                </div>
                <div className="flex justify-end
                    md:w-24 md:shrink-0 xl:w-41.5">
                    <ActiveTag isActive={center.isActive} />
                </div>
            </div>

            <button type="button" onClick={onEdit} className="self-start text-base leading-6 font-bold underline cursor-pointer
                md:self-center md:w-12 md:shrink-0 md:text-right xl:w-24">
                Edit
            </button>
        </li>
    )
}
