"use client";
import Link from "next/link";
import { use, useEffect, useState } from "react";
import { Button, buttonVariants } from "@/components/ui/button";
import PageHead from "@/components/dashboard/PageHead";
import CancelPopup from "@/components/requests/CancelPopup";
import PaymentTag from "@/components/requests/PaymentTag";
import PickupCard from "@/components/requests/PickupCard";
import ProgressCard from "@/components/requests/ProgressCard";
import RecycledCard from "@/components/requests/RecycledCard";
import RequestDetailsSkeleton from "@/components/requests/RequestDetailsSkeleton";
import RequestMessage from "@/components/requests/RequestMessage";
import StatusTag from "@/components/requests/StatusTag";
import WeightCard from "@/components/requests/WeightCard";
import { cancelRequest, getMyRequest } from "@/lib/api/requests";
import { formatDay, formatPickupDay } from "@/lib/pickup";
import { RequestDetails as Request } from "@/types/request";

// "Plastic", "Plastic and Metal", "Plastic, Paper and Glass"
const joinNames = (names: string[]) =>
    names.length < 2 ? names.join("") : `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;

// the whole /dashboard/requests/[id] page: it loads in the browser, because the server needs the customer's token
// params comes from the page as a promise; use() waits for it inside the page's <Suspense>
export default function RequestDetails({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    // undefined: still loading, null: didn't load
    const [request, setRequest] = useState<Request | "not found" | null>();
    const [isPopupOpen, setIsPopupOpen] = useState(false);
    const [cancelling, setCancelling] = useState(false);

    // load once when the page opens
    useEffect(() => {
        getMyRequest(id).then(setRequest);
    }, [id]);

    const handleTryAgain = async () => {
        setRequest(undefined);
        setRequest(await getMyRequest(id));
    };

    if (request === undefined) return <RequestDetailsSkeleton />;
    if (request === null) return <RequestMessage onTryAgain={handleTryAgain} />;
    if (request === "not found") return <RequestMessage />;

    // the toast's Try Again calls this again, so it reads request from this render
    const handleCancel = async () => {
        setCancelling(true);
        const isCancelled = await cancelRequest(request, handleCancel);
        setCancelling(false);
        setIsPopupOpen(false);
        // load it again, so the tags, cards and Progress all show the cancel
        if (isCancelled) setRequest(await getMyRequest(id));
    };

    const kinds = joinNames(request.items.map((item) => item.name));
    // the Operator has set the date once the request has been SCHEDULED, even if it moved on or was cancelled after
    const isDateSet = request.history.some((entry) => entry.status === "SCHEDULED");
    const day = formatPickupDay(request.pickupDate);
    const isCancellable = ["REQUESTED", "APPROVED", "SCHEDULED"].includes(request.status);
    const isEnded = request.status === "REJECTED" || request.status === "CANCELLED";

    return (
        <div className="flex flex-col gap-6">
            {/* the button depends on the status; Payments adds "Pay $4.30" for AWAITING_PAYMENT */}
            <PageHead heading={request.requestNumber} intro={`${kinds}, requested on ${formatDay(new Date(request.createdAt))}`} action={
                <>
                    {isCancellable && <Button variant="outline" onClick={() => setIsPopupOpen(true)}>Cancel Request</Button>}
                    {isEnded && <Link href="/dashboard/request-pickup" className={buttonVariants({ variant: "outline" })}>Request Again</Link>}
                </>
            } />

            <div className="flex flex-wrap gap-2.5">
                <StatusTag status={request.status} />
                <PaymentTag status={request.paymentStatus} />
            </div>

            {/* cards on the left take the free space; Progress is 300 wide on the right at xl, under them below */}
            <div className="flex flex-col gap-5
                xl:flex-row xl:items-start">
                <div className="flex flex-col flex-1 gap-5 min-w-0">
                    {request.status === "REJECTED" &&
                        <section className="flex flex-col gap-2.5 bg-destructive-soft text-destructive p-6 rounded-card-sm">
                            <h2 className="step-title">Why we said no</h2>
                            <p className="text-lg leading-6.75 font-medium wrap-anywhere">{request.rejectReason}</p>
                        </section>
                    }

                    {request.status === "CANCELLED" &&
                        <section className="flex flex-col gap-2.5 bg-card p-6 rounded-card-sm">
                            <h2 className="step-title">You cancelled this pickup</h2>
                            <p className="text-lg leading-6.75 font-medium text-muted-foreground">
                                {isDateSet ? `We won’t come on ${day}, and there’s nothing to pay.` : "We won’t come for this one, and there’s nothing to pay."}
                            </p>
                        </section>
                    }

                    <WeightCard request={request} />
                    <PickupCard request={request} isDateSet={isDateSet} />
                    {!isEnded && <RecycledCard recycling={request.recycling} kinds={kinds} />}
                </div>

                <ProgressCard request={request} className="xl:w-75 xl:shrink-0" />
            </div>

            <CancelPopup
                open={isPopupOpen}
                onOpenChange={setIsPopupOpen}
                requestNumber={request.requestNumber}
                day={isDateSet ? day : null}
                cancelling={cancelling}
                onCancel={handleCancel}
            />
        </div>
    )
}
