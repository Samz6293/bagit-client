"use client";
import { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import DashboardSelect from "@/components/dashboard/DashboardSelect";
import ListMessage from "@/components/dashboard/ListMessage";
import ListPages from "@/components/dashboard/ListPages";
import ListSkeleton from "@/components/dashboard/ListSkeleton";
import PageHead from "@/components/dashboard/PageHead";
import NoPayments from "@/components/payments/NoPayments";
import PaymentPopup from "@/components/payments/PaymentPopup";
import PaymentRow from "@/components/payments/PaymentRow";
import { getMyPayments } from "@/lib/api/payments";
import { paymentStatuses } from "@/lib/status";
import { Payment } from "@/types/payment";

// All, then the two a listed payment can be: Paid and Failed
const statusOptions = [
    { value: "all", label: "All" },
    ...paymentStatuses.filter((status) => status.value === "PAID" || status.value === "FAILED").map((status) => ({ value: status.value, label: status.label })),
];

// rows on one page, as in the design
const pageSize = 6;

const sortOptions = [
    { value: "newest", label: "Newest" },
    { value: "oldest", label: "Oldest" },
];

// the whole /dashboard/payments page, built like My Requests: it loads in the browser, because the server needs the customer's token
export default function MyPayments() {
    // undefined: still loading, null: didn't load
    const [payments, setPayments] = useState<Payment[] | null>();
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("all");
    const [sort, setSort] = useState("newest");
    const [page, setPage] = useState(1);
    // the payment View Details opened
    const [shownPayment, setShownPayment] = useState<Payment | null>(null);
    const [isPopupOpen, setIsPopupOpen] = useState(false);

    // load once when the page opens
    useEffect(() => {
        getMyPayments().then(setPayments);
    }, []);

    const handleTryAgain = async () => {
        setPayments(undefined);
        setPayments(await getMyPayments());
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

    const handleView = (payment: Payment) => {
        setShownPayment(payment);
        setIsPopupOpen(true);
    };

    // what the filters leave, worked out on every render; the server sends them newest first
    const query = search.trim().toLowerCase();
    const filtered = (payments ?? [])
        .filter((payment) => payment.requestNumber.toLowerCase().includes(query))
        .filter((payment) => status === "all" || payment.status === status);
    const shown = sort === "oldest" ? filtered.toReversed() : filtered;
    const pageRows = shown.slice((page - 1) * pageSize, page * pageSize);
    const isEmpty = payments?.length === 0;

    return (
        <>
            <PageHead heading="Your payments" intro="What you’ve paid, and what for." />

            {payments === undefined && <ListSkeleton />}

            {isEmpty && <NoPayments />}

            {/* the list card: the list, or the message when it didn't load */}
            {payments !== undefined && !isEmpty &&
                <div className="bg-background border-line pt-6 px-6 pb-2 rounded-card-sm">
                    {payments === null &&
                        <ListMessage heading="We couldn’t load your payments" text="Check your connection and try again."
                            button={{ label: "Try Again", onClick: handleTryAgain }} />
                    }

                    {payments && payments.length > 0 &&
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
                                        {pageRows.map((payment) => <PaymentRow key={payment._id} payment={payment} onView={() => handleView(payment)} />)}
                                    </ul>
                                    <ListPages page={page} pageSize={pageSize} total={shown.length} onPageChange={setPage} />
                                </>
                            }
                        </>
                    }
                </div>
            }

            <PaymentPopup payment={shownPayment} open={isPopupOpen} onOpenChange={setIsPopupOpen} />
        </>
    )
}
