"use client";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import CenterPopup from "@/components/centers/CenterPopup";
import CenterRow from "@/components/centers/CenterRow";
import DeleteCenterPopup from "@/components/centers/DeleteCenterPopup";
import DashboardSelect from "@/components/dashboard/DashboardSelect";
import ListMessage from "@/components/dashboard/ListMessage";
import ListPages from "@/components/dashboard/ListPages";
import ListSkeleton from "@/components/dashboard/ListSkeleton";
import PageHead from "@/components/dashboard/PageHead";
import { getAllCenters } from "@/lib/api/centers";
import { CenterWithTotals } from "@/types/center";

const statusOptions = [
    { value: "all", label: "All" },
    { value: "active", label: "Active" },
    { value: "inactive", label: "Inactive" },
];

const sortOptions = [
    { value: "name", label: "Name" },
    { value: "recycled", label: "Most recycled" },
];

const pageSize = 6;

// the whole /admin/centers page; works like Areas: it loads in the browser and the popups change the list
export default function Centers() {
    // undefined: still loading, null: didn't load
    const [centers, setCenters] = useState<CenterWithTotals[] | null>();
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("all");
    const [sort, setSort] = useState("name");
    const [page, setPage] = useState(1);

    // the center the popups are about (null: adding a new one); it stays set while a popup closes, so the title doesn't change mid-fade
    const [popupCenter, setPopupCenter] = useState<CenterWithTotals | null>(null);
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [isDeleteOpen, setIsDeleteOpen] = useState(false);
    // a new key on every open gives the form a fresh start: no old errors, status from this center
    const [formKey, setFormKey] = useState(0);

    // load once when the page opens; setCenters runs in .then, after the answer comes, not during the effect itself
    useEffect(() => {
        getAllCenters().then(setCenters);
    }, []);

    const handleTryAgain = async () => {
        setCenters(undefined);
        setCenters(await getAllCenters());
    };

    const handleOpenForm = (center: CenterWithTotals | null) => {
        setPopupCenter(center);
        setFormKey((key) => key + 1);
        setIsFormOpen(true);
    };

    // after a save or a delete: close the popups and load the list again, so the counts and order are the server's
    const handleChanged = async () => {
        setIsFormOpen(false);
        setIsDeleteOpen(false);
        setCenters(await getAllCenters());
    };

    // Delete Center in the edit popup swaps it for "Delete Old Glass House?"
    const handleDeleteClick = () => {
        setIsFormOpen(false);
        setIsDeleteOpen(true);
    };

    const handleClearFilters = () => {
        setSearch("");
        setStatus("all");
        setSort("name");
        setPage(1);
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

    // what the filters leave, worked out on every render instead of kept in state
    const query = search.trim().toLowerCase();
    const shown = (centers ?? [])
        .filter((center) => center.name.toLowerCase().includes(query))
        .filter((center) => status === "all" || center.isActive === (status === "active"))
        // toSorted returns a new array, so the list in state keeps its order
        .toSorted((a, b) => sort === "recycled" ? b.recycledKg - a.recycledKg : a.name.localeCompare(b.name));
    const pageRows = shown.slice((page - 1) * pageSize, page * pageSize);

    return (
        <>
            <PageHead heading="Recycling centers" intro="Where operators take the sorted waste."
                action={<Button onClick={() => handleOpenForm(null)}>Add Center</Button>} />

            {centers === undefined ?
                <ListSkeleton />
                :
                <div className="bg-background border-line pt-6 px-6 pb-2 rounded-card-sm">
                    {centers === null &&
                        <ListMessage heading="We couldn’t load the centers" text="Check your connection and try again."
                            button={{ label: "Try Again", onClick: handleTryAgain }} />
                    }

                    {centers?.length === 0 &&
                        <ListMessage heading="No centers yet" text="Add the first one, so operators know where to take the waste." />
                    }

                    {centers && centers.length > 0 &&
                        <>
                            {/* filters: one column below 375, then Search on its own row with the two selects under it, then all three in a row from md */}
                            <div className="grid grid-cols-1 gap-3 pb-6
                                xs:grid-cols-2 md:grid-cols-3">
                                <div className="xs:col-span-2
                                    md:col-span-1">
                                    <label htmlFor="search" className="dashboard-label block font-bold">Search</label>
                                    <Input id="search" type="search" placeholder="Name" value={search} onChange={(e) => handleSearch(e.target.value)}
                                        className="h-14 mt-2 px-4.5 text-lg leading-6" />
                                </div>
                                <DashboardSelect label="Status" id="status" value={status} onValueChange={handleStatus} options={statusOptions} />
                                <DashboardSelect label="Sort by" id="sort" value={sort} onValueChange={handleSort} options={sortOptions} />
                            </div>

                            {shown.length === 0 ?
                                <div className="border-t">
                                    <ListMessage heading="Nothing matches that" text="Check the name, or clear the filters to see everything."
                                        button={{ label: "Clear Filters", onClick: handleClearFilters }} />
                                </div>
                                :
                                <>
                                    <ul>
                                        {pageRows.map((center) => <CenterRow key={center._id} center={center} onEdit={() => handleOpenForm(center)} />)}
                                    </ul>
                                    <ListPages page={page} pageSize={pageSize} total={shown.length} onPageChange={setPage} />
                                </>
                            }
                        </>
                    }
                </div>
            }

            <CenterPopup key={formKey} open={isFormOpen} onOpenChange={setIsFormOpen} center={popupCenter}
                onSaved={handleChanged} onDelete={handleDeleteClick} />
            <DeleteCenterPopup open={isDeleteOpen} onOpenChange={setIsDeleteOpen} center={popupCenter} onDeleted={handleChanged} />
        </>
    )
}
