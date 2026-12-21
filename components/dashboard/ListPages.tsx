// the bottom line of a dashboard list: "7 to 12 of 12", then the page buttons
// the buttons only show when there's more than one page
// page counts from 1; the list works out which rows to show, this only draws the line
export default function ListPages({ page, pageSize, total, onPageChange }: { page: number, pageSize: number, total: number, onPageChange: (page: number) => void }) {
    const pageCount = Math.ceil(total / pageSize);
    const first = (page - 1) * pageSize + 1;
    const last = Math.min(page * pageSize, total);
    // [1, 2, 3] for three pages
    const pages = Array.from({ length: pageCount }, (_, index) => index + 1);

    return (
        <div className="flex flex-wrap items-center justify-between gap-3 border-t pt-4 pb-3">
            <p className="row-text text-muted-foreground">{first} to {last} of {total}</p>

            {/* flex-wrap: with many pages the buttons go onto a second line instead of widening a phone screen */}
            {pageCount > 1 &&
                <div className="flex flex-wrap items-center gap-2">
                    {/* Previous isn't drawn in the design: Next's style, on every page after the first */}
                    {page > 1 &&
                        <button type="button" onClick={() => onPageChange(page - 1)} className="pl-1 pr-2 row-text font-bold underline cursor-pointer">
                            Previous
                        </button>
                    }

                    {pages.map((number) =>
                        <button key={number} type="button" onClick={() => onPageChange(number)} aria-current={number === page ? "page" : undefined}
                            className={`flex items-center justify-center size-10 rounded-full row-text font-bold cursor-pointer
                                ${number === page ? "bg-primary text-primary-foreground" : "text-foreground"}`}>
                            {number}
                        </button>
                    )}

                    {page < pageCount &&
                        <button type="button" onClick={() => onPageChange(page + 1)} className="pl-2 pr-1 row-text font-bold underline cursor-pointer">
                            Next
                        </button>
                    }
                </div>
            }
        </div>
    )
}
