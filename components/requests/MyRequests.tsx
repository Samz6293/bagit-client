"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import DashboardSelect from "@/components/dashboard/DashboardSelect";
import ListMessage from "@/components/dashboard/ListMessage";
import ListPages from "@/components/dashboard/ListPages";
import ListSkeleton from "@/components/dashboard/ListSkeleton";
import PageHead from "@/components/dashboard/PageHead";
import MyRequestRow from "@/components/requests/MyRequestRow";
import NoRequests from "@/components/requests/NoRequests";
import { getMyRequests } from "@/lib/api/requests";
import { requestStatuses } from "@/lib/status";
import { RequestListItem } from "@/types/request";

// All, then every status in the order a request moves
const statusOptions = [
    { value: "all", label: "All" },
    ...requestStatuses.map((status) => ({ value: status.value, label: status.label })),
];

// rows on one page, as in the design
const pageSize = 6;

const sortOptions = [
    { value: "newest", label: "Newest" },
    { value: "oldest", label: "Oldest" },
];

// the whole /dashboard/requests page: it loads in the browser, because the server needs the customer's token
export default function MyRequests() {
    // undefined: still loading, null: didn't load
    const [requests, setRequests] = useState<RequestListItem[] | null>();
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("all");
    const [sort, setSort] = useState("newest");
    const [page, setPage] = useState(1);

    // load once when the page opens
    useEffect(() => {
        getMyRequests().then(setRequests);
    }, []);

    const handleTryAgain = async () => {
        setRequests(undefined);
        setRequests(await getMyRequests());
    };

    // a new search, status or order starts again at page 1, so nobody lands on a page that's now empty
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

    // what the filters leave, worked out on every render instead of kept in state
    // the server sends them newest first, so Oldest only has to turn the list around
    const query = search.trim().toLowerCase();
    const filtered = (requests ?? [])
        .filter((request) => request.requestNumber.toLowerCase().includes(query))
        .filter((request) => status === "all" || request.status === status);
    // toReversed returns a new array, so the list in state keeps its order
    const shown = sort === "oldest" ? filtered.toReversed() : filtered;
    // the six rows of this page: page 2 is rows 7 to 12, so slice from 6 up to (not including) 12
    const pageRows = shown.slice((page - 1) * pageSize, page * pageSize);
    // loaded, and the customer hasn't asked for anything yet
    const isEmpty = requests?.length === 0;

    return (
        <>
            {/* with no requests yet the button moves into the empty card, as in the design */}
            <PageHead heading="My requests" intro="Every pickup you’ve asked for."
                action={!isEmpty && <Link href="/dashboard/request-pickup" className={buttonVariants()}>Request Pickup</Link>} />

            {requests === undefined && <ListSkeleton />}

            {isEmpty && <NoRequests />}

            {/* the list card: the list, or the message when it didn't load */}
            {requests !== undefined && !isEmpty &&
                <div className="bg-background border-line pt-6 px-6 pb-2 rounded-card-sm">
                    {requests === null &&
                        <ListMessage heading="We couldn’t load your requests" text="Check your connection and try again."
                            button={{ label: "Try Again", onClick: handleTryAgain }} />
                    }

                    {requests && requests.length > 0 &&
                        <>
                            {/* filters: one column below 375, then Search on its own row with the two selects under it, then all three in a row from md */}
                            <div className="grid grid-cols-1 gap-3 pb-6
                                xs:grid-cols-2 md:grid-cols-3">
                                <div className="xs:col-span-2
                                    md:col-span-1">
                                    <label htmlFor="search" className="dashboard-label block font-bold">Search</label>
                                    <Input id="search" type="search" placeholder="Request number" value={search} onChange={(e) => handleSearch(e.target.value)}
                                        className="h-14 mt-2 px-4.5 text-lg leading-6" />
                                </div>
                                <DashboardSelect label="Status" id="status" value={status} onValueChange={handleStatus} options={statusOptions} />
                                <DashboardSelect label="Sort by" id="sort" value={sort} onValueChange={handleSort} options={sortOptions} />
                            </div>

                            {shown.length === 0 ?
                                <div className="border-t">
                                    <ListMessage heading="Nothing matches that" text="Check the number, or clear the filters to see everything."
                                        button={{ label: "Clear Filters", onClick: handleClearFilters }} />
                                </div>
                                :
                                <>
                                    <ul>
                                        {pageRows.map((request) => <MyRequestRow key={request._id} request={request} />)}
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
