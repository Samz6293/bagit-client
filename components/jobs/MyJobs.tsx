"use client";
import { use, useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import DashboardSelect from "@/components/dashboard/DashboardSelect";
import ListMessage from "@/components/dashboard/ListMessage";
import ListPages from "@/components/dashboard/ListPages";
import ListSkeleton from "@/components/dashboard/ListSkeleton";
import PageHead from "@/components/dashboard/PageHead";
import JobRow from "@/components/jobs/JobRow";
import { getMyJobs } from "@/lib/api/jobs";
import { requestStatuses } from "@/lib/status";
import { RequestDetails } from "@/types/request";

// a job reaches an operator once it's approved, so Requested and Rejected never show here
const jobStatuses = requestStatuses.filter((status) => status.value !== "REQUESTED" && status.value !== "REJECTED");
const statusOptions = [{ value: "all", label: "All" }, ...jobStatuses.map(({ value, label }) => ({ value, label }))];

const sortOptions = [
    { value: "newest", label: "Newest" },
    { value: "oldest", label: "Oldest" },
    { value: "pickup", label: "Pickup date" },
];

const pageSize = 6;

// the whole /operator/requests page: it loads in the browser, because the server needs the operator's token
// searchParams: the overview's "Set Dates" opens this page with ?status=APPROVED, so it starts on those
export default function MyJobs({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
    const { status: startStatus } = use(searchParams);
    // undefined: still loading, null: didn't load
    const [jobs, setJobs] = useState<RequestDetails[] | null>();
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState(startStatus && jobStatuses.some((item) => item.value === startStatus) ? startStatus : "all");
    const [sort, setSort] = useState("newest");
    const [page, setPage] = useState(1);

    useEffect(() => {
        getMyJobs().then(setJobs);
    }, []);

    const handleTryAgain = async () => {
        setJobs(undefined);
        setJobs(await getMyJobs());
    };

    // a new search, status or order starts again at page 1
    const handleSearch = (value: string) => {
        setSearch(value);
        setPage(1);
    };

    const handleStatus = (value: string) => {
        setStatus(value);
        setPage(1);
    };

    const handleSort = (value: string) => {
        setSort(value);
        setPage(1);
    };

    const handleClearFilters = () => {
        setSearch("");
        setStatus("all");
        setSort("newest");
        setPage(1);
    };

    // the server sends them newest first; Pickup date puts the soonest first ("2026-12-19" sorts as text)
    const query = search.trim().toLowerCase();
    const filtered = (jobs ?? [])
        .filter((job) => job.requestNumber.toLowerCase().includes(query) || job.customer.name.toLowerCase().includes(query))
        .filter((job) => status === "all" || job.status === status);
    let shown = filtered;
    if (sort === "oldest") shown = filtered.toReversed();
    if (sort === "pickup") shown = filtered.toSorted((a, b) => a.pickupDate.localeCompare(b.pickupDate));
    const pageRows = shown.slice((page - 1) * pageSize, page * pageSize);

    return (
        <>
            <PageHead heading="My jobs" intro="The pickups you’ve been given." />

            {jobs === undefined ?
                <ListSkeleton />
                :
                <div className="bg-background border-line pt-6 px-6 pb-2 rounded-card-sm">
                    {jobs === null &&
                        <ListMessage heading="We couldn’t load your jobs" text="Check your connection and try again."
                            button={{ label: "Try Again", onClick: handleTryAgain }} />
                    }

                    {jobs?.length === 0 &&
                        <ListMessage heading="No jobs yet" text="When the Admin gives you a pickup, it shows up here." />
                    }

                    {jobs && jobs.length > 0 &&
                        <>
                            {/* filters: one column below 375, then Search on its own row with the two selects under it, then all three in a row from md */}
                            <div className="grid grid-cols-1 gap-3 pb-6
                                xs:grid-cols-2 md:grid-cols-3">
                                <div className="xs:col-span-2
                                    md:col-span-1">
                                    <label htmlFor="search" className="dashboard-label block font-bold">Search</label>
                                    <Input id="search" type="search" placeholder="Request number or name" value={search} onChange={(e) => handleSearch(e.target.value)}
                                        className="h-14 mt-2 px-4.5 text-lg leading-6" />
                                </div>
                                <DashboardSelect label="Status" id="status" value={status} onValueChange={handleStatus} options={statusOptions} />
                                <DashboardSelect label="Sort by" id="sort" value={sort} onValueChange={handleSort} options={sortOptions} />
                            </div>

                            {shown.length === 0 ?
                                <div className="border-t">
                                    <ListMessage heading="Nothing matches that" text="Check the number or name, or clear the filters to see everything."
                                        button={{ label: "Clear Filters", onClick: handleClearFilters }} />
                                </div>
                                :
                                <>
                                    <ul>
                                        {pageRows.map((job) => <JobRow key={job._id} job={job} />)}
                                    </ul>
                                    <ListPages page={page} pageSize={pageSize} total={shown.length} onPageChange={setPage} />
                                </>
                            }
                        </>
                    }
                </div>
            }
        </>
    )
}
