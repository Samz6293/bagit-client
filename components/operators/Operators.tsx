"use client";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import DashboardSelect from "@/components/dashboard/DashboardSelect";
import ListMessage from "@/components/dashboard/ListMessage";
import ListPages from "@/components/dashboard/ListPages";
import ListSkeleton from "@/components/dashboard/ListSkeleton";
import PageHead from "@/components/dashboard/PageHead";
import AddOperatorPopup from "@/components/operators/AddOperatorPopup";
import DeleteOperatorPopup from "@/components/operators/DeleteOperatorPopup";
import EditOperatorPopup from "@/components/operators/EditOperatorPopup";
import OperatorDetailsPopup from "@/components/operators/OperatorDetailsPopup";
import OperatorRow from "@/components/operators/OperatorRow";
import { getOperators } from "@/lib/api/operators";
import { Operator } from "@/types/operator";

const statusOptions = [
    { value: "all", label: "All" },
    { value: "active", label: "Active" },
    { value: "inactive", label: "Inactive" },
];

const sortOptions = [
    { value: "name", label: "Name" },
    { value: "jobs", label: "Most jobs" },
];

// the design shows six operators a page
const pageSize = 6;

// which popup is open; only one at a time, so one value instead of four booleans
type OpenPopup = "add" | "details" | "edit" | "delete" | null;

// the whole /admin/operators page; works like Areas: it loads in the browser and the popups change the list
export default function Operators() {
    // undefined: still loading, null: didn't load
    const [operators, setOperators] = useState<Operator[] | null>();
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("all");
    const [sort, setSort] = useState("name");
    const [page, setPage] = useState(1);

    const [openPopup, setOpenPopup] = useState<OpenPopup>(null);
    // the operator the popups are about; it stays set while a popup closes, so the title doesn't change mid-fade
    const [popupOperator, setPopupOperator] = useState<Operator | null>(null);
    // a new key on every open gives a form a fresh start: no old errors or photo
    const [formKey, setFormKey] = useState(0);

    useEffect(() => {
        getOperators().then(setOperators);
    }, []);

    const handleTryAgain = async () => {
        setOperators(undefined);
        setOperators(await getOperators());
    };

    const handleOpen = (popup: OpenPopup, operator: Operator | null) => {
        if (operator) setPopupOperator(operator);
        setFormKey((key) => key + 1);
        setOpenPopup(popup);
    };

    // a popup's own close button or the shade only closes it
    const handleOpenChange = (open: boolean) => {
        if (!open) setOpenPopup(null);
    };

    // after any change: close the popup and load the list again, so the numbers are the server's
    // Turn Off keeps the details popup open, with the new tag and button, so it reloads without closing
    const handleChanged = async (keepOpen = false) => {
        if (!keepOpen) setOpenPopup(null);
        const fresh = await getOperators();
        setOperators(fresh);
        // the open details popup shows the copy from the new list
        const same = fresh?.find((operator) => operator._id === popupOperator?._id);
        if (same) setPopupOperator(same);
    };

    const handleClearFilters = () => {
        setSearch("");
        setStatus("all");
        setSort("name");
        setPage(1);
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

    // what the filters leave, worked out on every render instead of kept in state
    const query = search.trim().toLowerCase();
    const shown = (operators ?? [])
        .filter((operator) => operator.name.toLowerCase().includes(query) || operator.email.toLowerCase().includes(query))
        .filter((operator) => status === "all" || operator.isActive === (status === "active"))
        .toSorted((a, b) => sort === "jobs" ? b.jobCount - a.jobCount : a.name.localeCompare(b.name));
    const pageRows = shown.slice((page - 1) * pageSize, page * pageSize);

    return (
        <>
            <PageHead heading="Operators" intro="The people who collect the waste."
                action={<Button onClick={() => handleOpen("add", null)}>Add Operator</Button>} />

            {operators === undefined ?
                <ListSkeleton />
                :
                <div className="bg-background border-line pt-6 px-6 pb-2 rounded-card-sm">
                    {operators === null &&
                        <ListMessage heading="We couldn’t load the operators" text="Check your connection and try again."
                            button={{ label: "Try Again", onClick: handleTryAgain }} />
                    }

                    {operators?.length === 0 &&
                        <ListMessage heading="No operators yet" text="Add the first one, so requests can be approved." />
                    }

                    {operators && operators.length > 0 &&
                        <>
                            {/* filters: one column below 375, then Search on its own row with the two selects under it, then all three in a row from md */}
                            <div className="grid grid-cols-1 gap-3 pb-6
                                xs:grid-cols-2 md:grid-cols-3">
                                <div className="xs:col-span-2
                                    md:col-span-1">
                                    <label htmlFor="search" className="dashboard-label block font-bold">Search</label>
                                    <Input id="search" type="search" placeholder="Name or email" value={search} onChange={(e) => handleSearch(e.target.value)}
                                        className="h-14 mt-2 px-4.5 text-lg leading-6" />
                                </div>
                                <DashboardSelect label="Status" id="status" value={status} onValueChange={handleStatus} options={statusOptions} />
                                <DashboardSelect label="Sort by" id="sort" value={sort} onValueChange={handleSort} options={sortOptions} />
                            </div>

                            {shown.length === 0 ?
                                <div className="border-t">
                                    <ListMessage heading="Nothing matches that" text="Check the name or email, or clear the filters to see everyone."
                                        button={{ label: "Clear Filters", onClick: handleClearFilters }} />
                                </div>
                                :
                                <>
                                    <ul>
                                        {pageRows.map((operator) =>
                                            <OperatorRow key={operator._id} operator={operator} onView={() => handleOpen("details", operator)} />
                                        )}
                                    </ul>
                                    <ListPages page={page} pageSize={pageSize} total={shown.length} onPageChange={setPage} />
                                </>
                            }
                        </>
                    }
                </div>
            }

            <AddOperatorPopup key={`add-${formKey}`} open={openPopup === "add"} onOpenChange={handleOpenChange} onSaved={() => handleChanged()} />
            <OperatorDetailsPopup open={openPopup === "details"} onOpenChange={handleOpenChange} operator={popupOperator}
                onEdit={() => handleOpen("edit", null)} onDelete={() => handleOpen("delete", null)} onChanged={() => handleChanged(true)} />
            <EditOperatorPopup key={`edit-${formKey}`} open={openPopup === "edit"} onOpenChange={handleOpenChange} operator={popupOperator}
                onSaved={() => handleChanged()} />
            <DeleteOperatorPopup open={openPopup === "delete"} onOpenChange={handleOpenChange} operator={popupOperator}
                onDeleted={() => handleChanged()} />
        </>
    )
}
