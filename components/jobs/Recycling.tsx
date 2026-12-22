"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import ListMessage from "@/components/dashboard/ListMessage";
import ListPages from "@/components/dashboard/ListPages";
import ListSkeleton from "@/components/dashboard/ListSkeleton";
import PageHead from "@/components/dashboard/PageHead";
import ProcessingTag from "@/components/jobs/ProcessingTag";
import SortingForm from "@/components/jobs/SortingForm";
import MessageBag from "@/components/shared/MessageBag";
import { getActiveCenters } from "@/lib/api/centers";
import { getMyJobs } from "@/lib/api/jobs";
import { formatPickupDate } from "@/lib/pickup";
import { Center } from "@/types/center";
import { RequestDetails } from "@/types/request";

const pageSize = 6;

// the whole /operator/recycling page: the paid job being sorted on top, the other paid and finished ones below
export default function Recycling() {
    // undefined: still loading, null: didn't load
    const [jobs, setJobs] = useState<RequestDetails[] | null>();
    const [centers, setCenters] = useState<Center[] | null>();
    // the job in the top card; null: the oldest one still waiting
    const [pickedId, setPickedId] = useState<string | null>(null);
    const [page, setPage] = useState(1);

    // both at once; the form waits for the centers, so a saved center is there to be picked
    const loadAll = async () => {
        const [freshJobs, freshCenters] = await Promise.all([getMyJobs(), getActiveCenters()]);
        setJobs(freshJobs);
        setCenters(freshCenters);
    };

    useEffect(() => {
        Promise.all([getMyJobs(), getActiveCenters()]).then(([freshJobs, freshCenters]) => {
            setJobs(freshJobs);
            setCenters(freshCenters);
        });
    }, []);

    const handleTryAgain = async () => {
        setJobs(undefined);
        await loadAll();
    };

    // after Save or Mark as Completed: load again; a completed job leaves the top card for the next one
    const handleChanged = async () => {
        setPickedId(null);
        await loadAll();
    };

    // Sort in the list: that job goes into the top card, and the page scrolls up to it
    const handlePick = (id: string) => {
        setPickedId(id);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    // paid ones wait to be sorted, oldest first; completed ones are done, newest first (the server's order)
    const waiting = (jobs ?? []).filter((job) => job.status === "PAID").toReversed();
    const done = (jobs ?? []).filter((job) => job.status === "COMPLETED");
    const current = waiting.find((job) => job._id === pickedId) ?? waiting[0];
    const others = [...waiting.filter((job) => job !== current), ...done];
    const pageRows = others.slice((page - 1) * pageSize, page * pageSize);

    return (
        <>
            <PageHead heading="Recycling" intro="Sort the paid jobs and note what got recycled." />

            {jobs === undefined && <ListSkeleton />}

            {jobs === null &&
                <div className="bg-background border-line px-6 rounded-card-sm">
                    <ListMessage heading="We couldn’t load your jobs" text="Check your connection and try again."
                        button={{ label: "Try Again", onClick: handleTryAgain }} />
                </div>
            }

            {/* nothing paid or sorted yet: one card in the list's place, like "No requests yet" */}
            {jobs && others.length === 0 && !current &&
                <div className="flex flex-col items-center gap-4 bg-card py-14 px-6 rounded-card-sm text-center">
                    <MessageBag isServerDown={false} className="size-60" />
                    <h2 className="empty-title">Nothing to sort yet</h2>
                    <p className="list-message-text font-medium text-muted-foreground">Once a customer pays for a pickup, it shows up here so you can note what got recycled.</p>
                </div>
            }

            {jobs && (current || others.length > 0) &&
                <>
                    {/* the job being sorted, or a line when everything paid is sorted */}
                    <section className="flex flex-col gap-5 bg-background border-line p-6 rounded-card-sm">
                        {current ?
                            <>
                                <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                                    <h2 className="step-title wrap-anywhere">{current.requestNumber}, {current.customer.name}</h2>
                                    <ProcessingTag isProcessed={false} />
                                </div>
                                {/* the key starts the form again for each job */}
                                {centers !== undefined && <SortingForm key={current._id} job={current} centers={centers} onChanged={handleChanged} />}
                            </>
                            :
                            <ListMessage heading="Everything is sorted" text="New paid jobs will show up here." />
                        }
                    </section>

                    {others.length > 0 &&
                        <section className="flex flex-col bg-background border-line pt-6 px-6 pb-2 rounded-card-sm">
                            <h2 className="step-title pb-4.5">{current ? "Other paid jobs" : "Paid jobs"}</h2>
                            <ul>
                                {pageRows.map((job) => {
                                    const isDone = job.status === "COMPLETED";
                                    return (
                                        // the same row as My Jobs: number, customer and kinds | day and kg | tag | link
                                        <li key={job._id} className="flex flex-col gap-2.5 border-t py-4
                                            md:flex-row md:items-center md:gap-3.5">
                                            <div className="flex flex-col gap-0.75 min-w-0
                                                md:flex-1">
                                                <p className="text-lg leading-6 font-bold">{job.requestNumber}</p>
                                                <p className="row-text text-muted-foreground wrap-anywhere">{job.customer.name}</p>
                                                <p className="row-text text-muted-foreground">{job.items.map((item) => item.name).join(", ")}</p>
                                            </div>
                                            <div className="flex flex-wrap items-center justify-between gap-x-3.5 gap-y-2.5
                                                md:contents">
                                                <div className="flex flex-col gap-0.75
                                                    md:w-27.5 md:shrink-0">
                                                    <p className="row-text">{formatPickupDate(job.collectedDate ?? job.pickupDate)}</p>
                                                    <p className="row-text text-muted-foreground">{(job.totalWeight ?? 0).toLocaleString("en-US")} kg</p>
                                                </div>
                                                <div className="flex justify-end
                                                    md:w-41.5 md:shrink-0">
                                                    <ProcessingTag isProcessed={isDone} />
                                                </div>
                                            </div>
                                            {isDone ?
                                                <Link href={`/operator/requests/${job._id}`} className="self-start text-base leading-6 font-bold underline
                                                    md:self-center md:w-24 md:shrink-0 md:text-right">
                                                    Open
                                                </Link>
                                                :
                                                <button type="button" onClick={() => handlePick(job._id)} className="self-start text-base leading-6 font-bold underline cursor-pointer
                                                    md:self-center md:w-24 md:shrink-0 md:text-right">
                                                    Sort
                                                </button>
                                            }
                                        </li>
                                    )
                                })}
                            </ul>
                            <ListPages page={page} pageSize={pageSize} total={others.length} onPageChange={setPage} />
                        </section>
                    }
                </>
            }
        </>
    )
}
