"use client";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import AdminCategoryRow from "@/components/categories/AdminCategoryRow";
import CategoryConfirmPopup from "@/components/categories/CategoryConfirmPopup";
import CategoryPopup from "@/components/categories/CategoryPopup";
import DashboardSelect from "@/components/dashboard/DashboardSelect";
import ListMessage from "@/components/dashboard/ListMessage";
import ListPages from "@/components/dashboard/ListPages";
import ListSkeleton from "@/components/dashboard/ListSkeleton";
import PageHead from "@/components/dashboard/PageHead";
import { getAllCategories } from "@/lib/api/categories";
import { CategoryWithCount } from "@/types/category";

const statusOptions = [
    { value: "all", label: "All" },
    { value: "active", label: "Active" },
    { value: "inactive", label: "Inactive" },
];

const sortOptions = [
    { value: "name", label: "Name" },
    { value: "requests", label: "Most requests" },
    { value: "price", label: "Highest price" },
];

const pageSize = 6;

type OpenPopup = "form" | "turn off" | "delete" | null;

// the whole /admin/categories page; works like Areas: it loads in the browser and the popups change the list
export default function AdminCategories() {
    // undefined: still loading, null: didn't load
    const [categories, setCategories] = useState<CategoryWithCount[] | null>();
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("all");
    const [sort, setSort] = useState("name");
    const [page, setPage] = useState(1);

    const [openPopup, setOpenPopup] = useState<OpenPopup>(null);
    // the category the popups are about (null: adding a new one); it stays set while a popup closes
    const [popupCategory, setPopupCategory] = useState<CategoryWithCount | null>(null);
    const [formKey, setFormKey] = useState(0);

    useEffect(() => {
        getAllCategories().then(setCategories);
    }, []);

    const handleTryAgain = async () => {
        setCategories(undefined);
        setCategories(await getAllCategories());
    };

    const handleOpenForm = (category: CategoryWithCount | null) => {
        setPopupCategory(category);
        setFormKey((key) => key + 1);
        setOpenPopup("form");
    };

    const handleOpenChange = (open: boolean) => {
        if (!open) setOpenPopup(null);
    };

    // after a save, turn off or delete: close the popups and load the list again from the server
    const handleChanged = async () => {
        setOpenPopup(null);
        setCategories(await getAllCategories());
    };

    // a new search, filter or order starts again at page 1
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
        setSort("name");
        setPage(1);
    };

    const query = search.trim().toLowerCase();
    const shown = (categories ?? [])
        .filter((category) => category.name.toLowerCase().includes(query))
        .filter((category) => status === "all" || category.isActive === (status === "active"))
        .toSorted((a, b) => {
            if (sort === "requests") return b.requestCount - a.requestCount;
            if (sort === "price") return b.pricePerKg - a.pricePerKg;
            return a.name.localeCompare(b.name);
        });
    const pageRows = shown.slice((page - 1) * pageSize, page * pageSize);

    return (
        <>
            <PageHead heading="Categories" intro="The waste types customers can pick, and their prices."
                action={<Button onClick={() => handleOpenForm(null)}>Add Category</Button>} />

            {categories === undefined ?
                <ListSkeleton />
                :
                <div className="bg-background border-line pt-6 px-6 pb-2 rounded-card-sm">
                    {categories === null &&
                        <ListMessage heading="We couldn’t load the categories" text="Check your connection and try again."
                            button={{ label: "Try Again", onClick: handleTryAgain }} />
                    }

                    {categories?.length === 0 &&
                        <ListMessage heading="No categories yet" text="Add the first one, so customers can ask for a pickup." />
                    }

                    {categories && categories.length > 0 &&
                        <>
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
                                        {pageRows.map((category) =>
                                            <AdminCategoryRow key={category._id} category={category} onEdit={() => handleOpenForm(category)} />
                                        )}
                                    </ul>
                                    <ListPages page={page} pageSize={pageSize} total={shown.length} onPageChange={setPage} />
                                </>
                            }
                        </>
                    }
                </div>
            }

            <CategoryPopup key={formKey} open={openPopup === "form"} onOpenChange={handleOpenChange} category={popupCategory}
                onSaved={handleChanged} onTurnOff={() => setOpenPopup("turn off")} onDelete={() => setOpenPopup("delete")} />
            {/* one confirm popup; action stays "turn off" or "delete" while it fades out, so its words don't change */}
            <CategoryConfirmPopup open={openPopup === "turn off" || openPopup === "delete"} onOpenChange={handleOpenChange}
                category={popupCategory} action={openPopup === "delete" ? "delete" : "turn off"} onDone={handleChanged} />
        </>
    )
}
