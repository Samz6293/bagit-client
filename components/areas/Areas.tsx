"use client";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import AreaPopup from "@/components/areas/AreaPopup";
import AreaRow from "@/components/areas/AreaRow";
import DeleteAreaPopup from "@/components/areas/DeleteAreaPopup";
import DashboardSelect from "@/components/dashboard/DashboardSelect";
import ListMessage from "@/components/dashboard/ListMessage";
import ListPages from "@/components/dashboard/ListPages";
import ListSkeleton from "@/components/dashboard/ListSkeleton";
import PageHead from "@/components/dashboard/PageHead";
import { getAllAreas } from "@/lib/api/areas";
import { AreaWithCounts } from "@/types/area";

const statusOptions = [
    { value: "all", label: "All" },
    { value: "active", label: "Active" },
    { value: "inactive", label: "Inactive" },
];

const sortOptions = [
    { value: "name", label: "Name" },
    { value: "requests", label: "Most requests" },
];

// the Admin lists show six a page
const pageSize = 6;

// the whole /admin/areas page: it loads in the browser, because the server needs the Admin's token
// the popups change this list, so the list lives here as state
export default function Areas() {
    // undefined: still loading, null: didn't load
    const [areas, setAreas] = useState<AreaWithCounts[] | null>();
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("all");
    const [sort, setSort] = useState("name");
    const [page, setPage] = useState(1);

    // the area the popups are about (null: adding a new one); it stays set while a popup closes, so the title doesn't change mid-fade
    const [popupArea, setPopupArea] = useState<AreaWithCounts | null>(null);
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [isDeleteOpen, setIsDeleteOpen] = useState(false);
    // a new key on every open gives the form a fresh start: no old errors, status from this area
    const [formKey, setFormKey] = useState(0);

    // load once when the page opens; setAreas runs in .then, after the answer comes, not during the effect itself
    useEffect(() => {
        getAllAreas().then(setAreas);
    }, []);

    const handleTryAgain = async () => {
        setAreas(undefined);
        setAreas(await getAllAreas());
    };

    const handleOpenForm = (area: AreaWithCounts | null) => {
        setPopupArea(area);
        setFormKey((key) => key + 1);
        setIsFormOpen(true);
    };

    // after a save or a delete: close the popups and load the list again, so the counts and order are the server's
    const handleChanged = async () => {
        setIsFormOpen(false);
        setIsDeleteOpen(false);
        setAreas(await getAllAreas());
    };

    // Delete Area in the edit popup swaps it for "Delete Harbor?"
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
    const shown = (areas ?? [])
        .filter((area) => area.name.toLowerCase().includes(query))
        .filter((area) => status === "all" || area.isActive === (status === "active"))
        // toSorted returns a new array, so the list in state keeps its order
        .toSorted((a, b) => sort === "requests" ? b.requestCount - a.requestCount : a.name.localeCompare(b.name));
    const pageRows = shown.slice((page - 1) * pageSize, page * pageSize);

    return (
        <>
            <PageHead heading="Areas" intro="Where we collect. Customers can only pick active areas."
                action={<Button onClick={() => handleOpenForm(null)}>Add Area</Button>} />

            {areas === undefined ?
                <ListSkeleton />
                :
                <div className="bg-background border-line pt-6 px-6 pb-2 rounded-card-sm">
                    {areas === null &&
                        <ListMessage heading="We couldn’t load the areas" text="Check your connection and try again."
                            button={{ label: "Try Again", onClick: handleTryAgain }} />
                    }

                    {areas?.length === 0 &&
                        <ListMessage heading="No areas yet" text="Add the first one, so customers can request a pickup." />
                    }

                    {areas && areas.length > 0 &&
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
                                        {pageRows.map((area) => <AreaRow key={area._id} area={area} onEdit={() => handleOpenForm(area)} />)}
                                    </ul>
                                    <ListPages page={page} pageSize={pageSize} total={shown.length} onPageChange={setPage} />
                                </>
                            }
                        </>
                    }
                </div>
            }

            <AreaPopup key={formKey} open={isFormOpen} onOpenChange={setIsFormOpen} area={popupArea}
                onSaved={handleChanged} onDelete={handleDeleteClick} />
            <DeleteAreaPopup open={isDeleteOpen} onOpenChange={setIsDeleteOpen} area={popupArea} onDeleted={handleChanged} />
        </>
    )
}
