"use client";
import { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import DashboardSelect from "@/components/dashboard/DashboardSelect";
import ListMessage from "@/components/dashboard/ListMessage";
import ListPages from "@/components/dashboard/ListPages";
import ListSkeleton from "@/components/dashboard/ListSkeleton";
import PageHead from "@/components/dashboard/PageHead";
import AdminRequestPopup from "@/components/requests/AdminRequestPopup";
import AdminRequestRow from "@/components/requests/AdminRequestRow";
import CancelPopup from "@/components/requests/CancelPopup";
import RejectPopup from "@/components/requests/RejectPopup";
import { getOperators } from "@/lib/api/operators";
import { cancelRequestAsAdmin, getAllRequests } from "@/lib/api/requests";
import { paymentStatuses, requestStatuses } from "@/lib/status";
import { Operator } from "@/types/operator";
import { RequestDetails } from "@/types/request";

// both filters come from lib/status.ts, so a new status shows up here by itself
const statusOptions = [{ value: "all", label: "All" }, ...requestStatuses.map(({ value, label }) => ({ value, label }))];
const paymentOptions = [{ value: "all", label: "All" }, ...paymentStatuses.map(({ value, label }) => ({ value, label }))];

const sortOptions = [
    { value: "newest", label: "Newest" },
    { value: "oldest", label: "Oldest" },
];

const pageSize = 6;

// which popup is open; Reject and Cancel open from the request's own popup and go back to it
type OpenPopup = "request" | "reject" | "cancel" | null;

// the whole /admin/requests page; like the other Admin lists, it loads in the browser and filters there
export default function AdminRequests() {
    // undefined: still loading, null: didn't load
    const [requests, setRequests] = useState<RequestDetails[] | null>();
    // every operator, for the "Who should collect it?" select; null: they didn't load
    const [operators, setOperators] = useState<Operator[] | null>(null);
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("all");
    const [payment, setPayment] = useState("all");
    const [sort, setSort] = useState("newest");
    const [page, setPage] = useState(1);

    const [openPopup, setOpenPopup] = useState<OpenPopup>(null);
    // the request the popups are about; it stays set while a popup closes, so the title doesn't change mid-fade
    const [popupRequest, setPopupRequest] = useState<RequestDetails | null>(null);
    // a new key on every open gives a popup a fresh start: its select and reason start again
    const [popupKey, setPopupKey] = useState(0);
    const [cancelling, setCancelling] = useState(false);

    // both lists load together; Promise.all waits for the two answers at once instead of one after the other
    const loadAll = async () => {
        const [freshRequests, freshOperators] = await Promise.all([getAllRequests(), getOperators()]);
        setRequests(freshRequests);
        setOperators(freshOperators);
    };

    // load once when the page opens; the state is set in .then, after the answers come, not during the effect itself
    useEffect(() => {
        Promise.all([getAllRequests(), getOperators()]).then(([freshRequests, freshOperators]) => {
            setRequests(freshRequests);
            setOperators(freshOperators);
        });
    }, []);

    const handleTryAgain = async () => {
        setRequests(undefined);
        await loadAll();
    };

    const handleOpen = (popup: OpenPopup, request: RequestDetails | null) => {
        if (request) setPopupRequest(request);
        setPopupKey((key) => key + 1);
        setOpenPopup(popup);
    };

    const handleOpenChange = (open: boolean) => {
        if (!open) setOpenPopup(null);
    };

    // after a change, or when the request moved on without us: close the popups and load again from the server
    const handleChanged = async () => {
        setOpenPopup(null);
        await loadAll();
    };

    const handleCancel = async () => {
        if (!popupRequest) return;
        setCancelling(true);
        const result = await cancelRequestAsAdmin(popupRequest, handleCancel);
        setCancelling(false);
        if (result !== "failed") handleChanged();
    };

    // a new search, filter or order starts again at page 1, so nobody lands on a page that's now empty
    const handleSearch = (value: string) => {
        setSearch(value);
        setPage(1);
    };

    const handleStatus = (value: string) => {
        setStatus(value);
        setPage(1);
    };

    const handlePayment = (value: string) => {
        setPayment(value);
        setPage(1);
    };

    const handleSort = (value: string) => {
        setSort(value);
        setPage(1);
    };

    const handleClearFilters = () => {
        setSearch("");
        setStatus("all");
        setPayment("all");
        setSort("newest");
        setPage(1);
    };

    // what the filters leave, worked out on every render; the server sends them newest first
    const query = search.trim().toLowerCase();
    const filtered = (requests ?? [])
        .filter((request) => request.requestNumber.toLowerCase().includes(query) || request.customer.name.toLowerCase().includes(query))
        .filter((request) => status === "all" || request.status === status)
        .filter((request) => payment === "all" || request.paymentStatus === payment);
    const shown = sort === "oldest" ? filtered.toReversed() : filtered;
    const pageRows = shown.slice((page - 1) * pageSize, page * pageSize);

    return (
        <>
            <PageHead heading="Requests" intro="Every pickup, from every customer." />

            {requests === undefined ?
                <ListSkeleton />
                :
                <div className="bg-background border-line pt-6 px-6 pb-2 rounded-card-sm">
                    {requests === null &&
                        <ListMessage heading="We couldn’t load the requests" text="Check your connection and try again."
                            button={{ label: "Try Again", onClick: handleTryAgain }} />
                    }

                    {requests?.length === 0 &&
                        <ListMessage heading="No requests yet" text="When a customer asks for a pickup, it shows up here." />
                    }

                    {requests && requests.length > 0 &&
                        <>
                            {/* filters: one column below 375; then Search, Status + Payment, then Sort by
                                md: Search wide with Status + Payment, Sort by below; xl: all four in one row */}
                            <div className="grid grid-cols-1 gap-3 pb-6
                                xs:grid-cols-2 md:grid-cols-4">
                                <div className="xs:col-span-2
                                    xl:col-span-1">
                                    <label htmlFor="search" className="dashboard-label block font-bold">Search</label>
                                    <Input id="search" type="search" placeholder="Request number or name" value={search} onChange={(e) => handleSearch(e.target.value)}
                                        className="h-14 mt-2 px-4.5 text-lg leading-6" />
                                </div>
                                <DashboardSelect label="Status" id="status" value={status} onValueChange={handleStatus} options={statusOptions} />
                                <DashboardSelect label="Payment" id="payment" value={payment} onValueChange={handlePayment} options={paymentOptions} />
                                <DashboardSelect label="Sort by" id="sort" value={sort} onValueChange={handleSort} options={sortOptions}
                                    className="xs:col-span-2
                                        md:col-span-4 xl:col-span-1" />
                            </div>

                            {shown.length === 0 ?
                                <div className="border-t">
                                    <ListMessage heading="Nothing matches that" text="Check the number or name, or clear the filters to see everything."
                                        button={{ label: "Clear Filters", onClick: handleClearFilters }} />
                                </div>
                                :
                                <>
                                    <ul>
                                        {pageRows.map((request) =>
                                            <AdminRequestRow key={request._id} request={request} onOpen={() => handleOpen("request", request)} />
                                        )}
                                    </ul>
                                    <ListPages page={page} pageSize={pageSize} total={shown.length} onPageChange={setPage} />
                                </>
                            }
                        </>
                    }
                </div>
            }

            <AdminRequestPopup key={`request-${popupKey}`} open={openPopup === "request"} onOpenChange={handleOpenChange}
                request={popupRequest} operators={operators}
                onReject={() => handleOpen("reject", null)} onCancel={() => handleOpen("cancel", null)} onChanged={handleChanged} />
            <RejectPopup key={`reject-${popupKey}`} open={openPopup === "reject"} onOpenChange={handleOpenChange} request={popupRequest}
                onBack={() => handleOpen("request", null)} onChanged={handleChanged} />
            <CancelPopup open={openPopup === "cancel"} onOpenChange={handleOpenChange} requestNumber={popupRequest?.requestNumber ?? ""} day={null}
                cancelling={cancelling} onCancel={handleCancel}
                text={`${popupRequest?.customer.name.split(" ")[0]} will see it’s cancelled, and the operator loses the job. You can’t undo this.`} />
        </>
    )
}
