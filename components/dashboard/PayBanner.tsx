"use client";
import { LoaderCircle } from "lucide-react";
import { useState } from "react";
import { startPayment } from "@/lib/api/payments";
import { formatPrice } from "@/lib/price";
import { CustomerStats } from "@/types/stats";

// "BG-1031 is ready to pay" on the Customer's overview: Pay Now opens Stripe for that request,
// the same way as the Pay button on Request Details; the price comes from the server, never from here
export default function PayBanner({ request }: { request: NonNullable<CustomerStats["toPay"]> }) {
    const [paying, setPaying] = useState(false);

    // the toast's Try Again calls this again; on success the browser leaves for Stripe, so paying stays on
    const handlePay = async () => {
        setPaying(true);
        const isOpening = await startPayment(request._id, handlePay);
        if (!isOpening) setPaying(false);
    };

    return (
        <div className="flex flex-col items-stretch gap-4 bg-sun text-sun-foreground py-5.5 pl-7 pr-6 rounded-card-sm
            md:flex-row md:items-center md:gap-5">
            <div className="flex flex-col flex-1 gap-1">
                <h2 className="step-title">{request.requestNumber} is ready to pay</h2>
                <p className="text-lg leading-6.5 font-medium">We weighed your bags at {request.kg.toLocaleString("en-US")} kg. The final price is {formatPrice(request.finalFee)}.</p>
            </div>
            {/* the dark button on the yellow banner in both themes, as on the Admin's and Operator's banners */}
            <button type="button" disabled={paying} onClick={handlePay} className="flex items-center justify-center gap-2 shrink-0 bg-sun-foreground text-sun px-7 py-4 rounded-full text-lg leading-6 font-bold cursor-pointer
                hover:opacity-90 disabled:opacity-70">
                {paying && <LoaderCircle className="size-5 animate-spin" />}
                {paying ? "Opening Stripe…" : "Pay Now"}
            </button>
        </div>
    )
}
