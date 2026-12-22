import ActiveTag from "@/components/dashboard/ActiveTag";
import { Operator } from "@/types/operator";

// one operator in the Admin's list; laid out like AreaRow
// mobile: name block, then numbers with the tag on their right, then View Details
// md and up: one row, and the middle wrapper gets md:contents, so numbers and tag become columns of the row itself
export default function OperatorRow({ operator, onView }: { operator: Operator, onView: () => void }) {
    return (
        <li className="flex flex-col gap-2.5 border-t py-4
            md:flex-row md:items-center md:gap-3.5">
            {/* name, email, phone */}
            <div className="flex flex-col gap-0.75 min-w-0
                md:flex-1">
                <p className="text-lg leading-6 font-bold wrap-anywhere">{operator.name}</p>
                <p className="row-text text-muted-foreground wrap-anywhere">{operator.email}</p>
                <p className="row-text text-muted-foreground">{operator.phone}</p>
            </div>

            {/* numbers + tag */}
            <div className="flex flex-wrap items-center justify-between gap-x-3.5 gap-y-2.5
                md:contents">
                <div className="flex flex-col gap-0.75
                    md:w-27.5 md:shrink-0">
                    <p className="row-text">
                        {operator.jobCount === 0 ? "No jobs yet" : `${operator.jobCount.toLocaleString("en-US")} ${operator.jobCount === 1 ? "job" : "jobs"}`}
                    </p>
                    <p className="row-text text-muted-foreground">{operator.collectedKg.toLocaleString("en-US")} kg</p>
                </div>
                <div className="flex justify-end
                    md:w-24 md:shrink-0 xl:w-41.5">
                    <ActiveTag isActive={operator.isActive} />
                </div>
            </div>

            <button type="button" onClick={onView} className="self-start text-base leading-6 font-bold underline whitespace-nowrap cursor-pointer
                md:self-center md:shrink-0">
                View Details
            </button>
        </li>
    )
}
