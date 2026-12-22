"use client";
import { use, useEffect, useState } from "react";
import PageHead from "@/components/dashboard/PageHead";
import CollectSteps from "@/components/jobs/CollectSteps";
import JobPickupCard from "@/components/jobs/JobPickupCard";
import JobStep from "@/components/jobs/JobStep";
import PriceLines from "@/components/jobs/PriceLines";
import ScheduleStep from "@/components/jobs/ScheduleStep";
import SortingForm from "@/components/jobs/SortingForm";
import ProgressCard from "@/components/requests/ProgressCard";
import RecycledCard from "@/components/requests/RecycledCard";
import RequestDetailsSkeleton from "@/components/requests/RequestDetailsSkeleton";
import RequestMessage from "@/components/requests/RequestMessage";
import StatusTag from "@/components/requests/StatusTag";
import { getActiveCenters } from "@/lib/api/centers";
import { getMyJob } from "@/lib/api/jobs";
import { formatDay, formatPickupDate } from "@/lib/pickup";
import { Center } from "@/types/center";
import { RequestDetails, RequestStatus } from "@/types/request";

// "Plastic", "Plastic and Metal", "Plastic, Paper and Glass"
const joinNames = (names: string[]) =>
    names.length < 2 ? names.join("") : `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;

// what Progress says under the step the job is at: the Operator's next move
const nextMoves: Partial<Record<RequestStatus, string>> = {
    APPROVED: "Set a date next",
    COLLECTED: "Confirm the price next",
    AWAITING_PAYMENT: "Waiting for them to pay",
    PAID: "Sort it next",
};

// the whole /operator/requests/[id] page: it loads in the browser, because the server needs the operator's token
// params comes from the page as a promise; use() waits for it inside the page's <Suspense>
export default function JobDetails({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    // undefined: still loading, null: didn't load
    const [job, setJob] = useState<RequestDetails | "not found" | null>();
    // the active centers, for step 4; undefined until they've loaded, null if they didn't
    const [centers, setCenters] = useState<Center[] | null>();

    useEffect(() => {
        getMyJob(id).then(setJob);
        getActiveCenters().then(setCenters);
    }, [id]);

    const handleTryAgain = async () => {
        setJob(undefined);
        setJob(await getMyJob(id));
    };

    // after every step, and when the job moved on meanwhile: load it again, so the cards and Progress follow
    const handleChanged = async () => {
        setJob(await getMyJob(id));
    };

    if (job === undefined) return <RequestDetailsSkeleton />;
    if (job === null) return <RequestMessage isJob onTryAgain={handleTryAgain} />;
    if (job === "not found") return <RequestMessage isJob />;

    const status = job.status;
    const customer = job.customer.name.split(" ")[0];
    // "Nadia Das, plastic, about 5 kg" from the guesses; the weighed kg once collected
    const guess = job.items.reduce((sum, item) => sum + item.estimatedWeight, 0);
    const weight = job.totalWeight !== undefined ? `${job.totalWeight} kg` : `about ${guess} kg`;
    const intro = `${job.customer.name}, ${joinNames(job.items.map((item) => item.name)).toLowerCase()}, ${weight}`;

    // the confirmed price's lines, once the server has worked it out
    const isPriced = ["AWAITING_PAYMENT", "PAID", "COMPLETED"].includes(status);
    const paidAt = job.history.find((entry) => entry.status === "PAID")?.at;
    const priceLines = job.items.map((item) => ({ key: item.categoryId, name: item.name, kg: item.actualWeight ?? 0, pricePerKg: item.pricePerKg }));

    // Progress's line under the current step: the date once scheduled, otherwise the next move
    const nowLine = status === "SCHEDULED" ? formatPickupDate(job.pickupDate) : nextMoves[status];

    return (
        <div className="flex flex-col gap-6">
            <PageHead heading={job.requestNumber} intro={intro} />

            <div className="flex flex-wrap gap-2.5">
                <StatusTag status={status} />
            </div>

            {/* cards on the left take the free space; Progress is 300 wide on the right at xl, under them below */}
            <div className="flex flex-col gap-5
                xl:flex-row xl:items-start">
                <div className="flex flex-col flex-1 gap-5 min-w-0">
                    {status === "CANCELLED" &&
                        <section className="flex flex-col gap-2.5 bg-card p-6 rounded-card-sm">
                            <h2 className="step-title">This job was cancelled</h2>
                            <p className="text-lg leading-6.75 font-medium text-muted-foreground">You don’t need to go. It stays here so you can see what happened.</p>
                        </section>
                    }

                    <JobPickupCard job={job} />

                    {status === "APPROVED" &&
                        <>
                            <ScheduleStep job={job} onChanged={handleChanged} />
                            <JobStep title="2. Weigh the waste" note="This opens once the date is set." />
                        </>
                    }

                    {/* the key starts the form again with the saved values after every save */}
                    {(status === "SCHEDULED" || status === "COLLECTED") &&
                        <CollectSteps key={`${status}-${job.totalWeight}`} job={job} onChanged={handleChanged} />
                    }

                    {isPriced &&
                        <JobStep title="3. Final price">
                            <PriceLines lines={priceLines} total={job.finalFee ?? 0} />
                            <p className="text-base leading-6 text-muted-foreground">
                                {paidAt ? `${customer} paid this on ${formatDay(new Date(paidAt))}.` : `Waiting for ${customer} to pay. You’ll sort it after that.`}
                            </p>
                        </JobStep>
                    }

                    {status === "AWAITING_PAYMENT" && <JobStep title="4. Sort the waste" note={`This opens once ${customer} has paid.`} />}

                    {/* the form waits for the centers, so a saved center is there to be picked when it starts */}
                    {status === "PAID" &&
                        <JobStep title="4. Sort the waste" isActive>
                            {centers === undefined ?
                                <p className="text-lg leading-6.5 font-medium text-muted-foreground">Loading the centers…</p>
                                :
                                <SortingForm job={job} centers={centers} onChanged={handleChanged} />
                            }
                        </JobStep>
                    }

                    {status === "COMPLETED" && <RecycledCard recycling={job.recycling} kinds={joinNames(job.items.map((item) => item.name))} />}
                </div>

                <ProgressCard request={job} nowLine={nowLine} className="xl:w-75 xl:shrink-0" />
            </div>
        </div>
    )
}
