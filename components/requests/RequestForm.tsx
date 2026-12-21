"use client";
import { useState } from "react";
import DashboardField from "@/components/dashboard/DashboardField";
import DashboardSelect from "@/components/dashboard/DashboardSelect";
import PhotoBox from "@/components/requests/PhotoBox";
import PickCard from "@/components/requests/PickCard";
import RequestSentPopup from "@/components/requests/RequestSentPopup";
import RequestSummary from "@/components/requests/RequestSummary";
import StepCard from "@/components/requests/StepCard";
import { sendRequest, uploadWastePhoto } from "@/lib/api/requests";
import { getPickupDays, timeSlots } from "@/lib/pickup";
import { weightError } from "@/lib/validate";
import { Area } from "@/types/area";
import { Category } from "@/types/category";
import { PickupLine } from "@/types/request";

const emptyLine: PickupLine = { weight: "", description: "", image: "", imageName: "" };
const timeOptions = timeSlots.map((slot) => ({ value: slot, label: slot }));

// the three steps of Request Pickup and the summary beside them
// every value lives in state, because the summary shows them as they change
// defaultAddress: the customer's address from their profile, so most people don't type it again
export default function RequestForm({ categories, areas, defaultAddress }: { categories: Category[], areas: Area[], defaultAddress: string }) {
    // one line per picked category, found by its _id: { "64b…": { weight: "4", … } }
    const [lines, setLines] = useState<Record<string, PickupLine>>({});
    // the categories whose photo is uploading right now
    const [uploadingIds, setUploadingIds] = useState<string[]>([]);
    const [address, setAddress] = useState(defaultAddress);
    // null until the customer picks one, so the select shows its placeholder
    const [areaId, setAreaId] = useState<string | null>(null);
    const [pickupDate, setPickupDate] = useState<string | null>(null);
    const [timeSlot, setTimeSlot] = useState<string | null>(null);
    const [instructions, setInstructions] = useState("");
    // messages found by each field's id: { "weight-64b…": "Guess the weight in kg." }
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [sending, setSending] = useState(false);
    // the saved request, for the popup; null while it's closed
    const [sent, setSent] = useState<{ _id: string, requestNumber: string } | null>(null);

    // in the same order as step 1's cards, not the order they were picked in
    const picked = categories.filter((category) => lines[category._id]);
    const areaOptions = areas.map((area) => ({ value: area._id, label: area.name }));
    const dayOptions = getPickupDays();

    // what the summary shows, worked out on every render
    const areaName = areas.find((area) => area._id === areaId)?.name;
    const dayLabel = dayOptions.find((day) => day.value === pickupDate)?.label;
    const place = [address.trim(), areaName].filter(Boolean).join(", ");
    const when = [dayLabel, timeSlot].filter(Boolean).join(", ");
    const summaryLines = picked.map((category) => ({
        id: category._id,
        name: category.name,
        pricePerKg: category.pricePerKg,
        // a weight that would be refused shows as not added yet, so the price never counts it
        kg: weightError(lines[category._id].weight) ? null : Number(lines[category._id].weight),
    }));

    // picks a category, or takes it out again with what was typed for it
    const handlePick = (id: string) => {
        setLines((old) => {
            const next = { ...old };
            if (next[id]) delete next[id];
            else next[id] = emptyLine;
            return next;
        });
        // picking clears "Pick at least one"
        setErrors((old) => ({ ...old, picks: "" }));
    };

    // changes some of one line's values; Partial<PickupLine> means "any of PickupLine's fields"
    const updateLine = (id: string, changes: Partial<PickupLine>) => {
        // the category may have been taken out while its photo uploaded: then there's nothing to change
        setLines((old) => old[id] ? { ...old, [id]: { ...old[id], ...changes } } : old);
    };

    // the photo uploads as soon as it's picked, so sending the request later only sends its link
    const handlePhoto = async (id: string, photo: File) => {
        setUploadingIds((ids) => [...ids, id]);
        const url = await uploadWastePhoto(photo);
        setUploadingIds((ids) => ids.filter((uploadingId) => uploadingId !== id));
        if (url) updateLine(id, { image: url, imageName: photo.name });
    };

    const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        const form = e.currentTarget;

        // every message at once, in the order of the page, so the first one is the one to move to
        const found: Record<string, string> = {};
        if (picked.length === 0) found.picks = "Pick at least one kind of waste.";
        for (const category of picked) {
            const message = weightError(lines[category._id].weight);
            if (message) found[`weight-${category._id}`] = message;
        }
        if (!address.trim()) found.address = "Enter the pickup address.";
        if (!areaId) found.area = "Choose your area.";
        if (!pickupDate) found.pickupDate = "Choose a day.";
        if (!timeSlot) found.timeSlot = "Choose a time.";
        setErrors(found);

        const firstWrong = Object.keys(found)[0];
        if (firstWrong) {
            // "picks" is the card grid: move to its first card
            form.querySelector<HTMLElement>(firstWrong === "picks" ? "#picks button" : `#${firstWrong}`)?.focus();
            return;
        }
        // the checks above make sure these three are picked; the if only tells TypeScript
        if (!areaId || !pickupDate || !timeSlot) return;

        setSending(true);
        const saved = await sendRequest({
            items: picked.map((category) => ({
                categoryId: category._id,
                estimatedWeight: Number(lines[category._id].weight),
                description: lines[category._id].description.trim(),
                image: lines[category._id].image,
            })),
            address: address.trim(),
            areaId,
            pickupDate,
            timeSlot,
            instructions: instructions.trim(),
            // Try Again in the toast sends this same form again
        }, () => form.requestSubmit());
        setSending(false);
        if (saved) setSent(saved);
    };

    // closing the popup empties the form, so the same request isn't sent twice by mistake
    const handleClosePopup = () => {
        setSent(null);
        setLines({});
        setAddress(defaultAddress);
        setAreaId(null);
        setPickupDate(null);
        setTimeSlot(null);
        setInstructions("");
    };

    return (
        // noValidate: our own messages instead of the browser's
        // one column below xl; at xl the summary is on the right, 320 wide, and stays in view while the steps scroll
        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5
            xl:flex-row xl:items-start">
            <div className="flex flex-col flex-1 gap-5 min-w-0">
                {/* 1: what */}
                <StepCard number={1} title="What are you throwing away?">
                    <div>
                        <div id="picks" className="grid grid-cols-1 gap-2.5
                            xs:grid-cols-2 md:grid-cols-4">
                            {categories.map((category) =>
                                <PickCard key={category._id} category={category} isPicked={!!lines[category._id]} onClick={() => handlePick(category._id)} />
                            )}
                        </div>
                        {errors.picks && <p className="mt-3 text-destructive leading-5.5 font-semibold">{errors.picks}</p>}
                    </div>
                </StepCard>

                {/* 2: how much of each */}
                <StepCard number={2} title="About how much?">
                    <p className="text-lg leading-6.5 text-muted-foreground">
                        {picked.length === 0 ? "Pick what you’re throwing away first, then guess how much of each." : "A guess is fine. We weigh it when we collect it."}
                    </p>

                    {/* one row per picked kind; no gap down, because each field already ends in its message line */}
                    {picked.length > 0 &&
                        <div>
                            {picked.map((category) =>
                                <div key={category._id} className="grid grid-cols-1 gap-x-3
                                    xs:grid-cols-2 md:grid-cols-3">
                                    <DashboardField label={`${category.name}, in kg`} name={`weight-${category._id}`} inputMode="decimal"
                                        value={lines[category._id].weight} onChange={(weight) => updateLine(category._id, { weight })}
                                        error={errors[`weight-${category._id}`]} />
                                    <PhotoBox id={`photo-${category._id}`} fileName={lines[category._id].imageName}
                                        uploading={uploadingIds.includes(category._id)} onPick={(photo) => handlePhoto(category._id, photo)} />
                                    <DashboardField label="Description (optional)" name={`description-${category._id}`}
                                        value={lines[category._id].description} onChange={(description) => updateLine(category._id, { description })}
                                        className="xs:col-span-2 md:col-span-1" />
                                </div>
                            )}
                        </div>
                    }
                </StepCard>

                {/* 3: where and when */}
                <StepCard number={3} title="Where and when?">
                    <div className="grid grid-cols-1 gap-x-3
                        md:grid-cols-2">
                        <DashboardField label="Pickup address" name="address" autoComplete="street-address" value={address} onChange={setAddress} error={errors.address} />
                        <DashboardSelect label="Area" id="area" value={areaId} onValueChange={setAreaId} options={areaOptions} placeholder="Choose your area" error={errors.area ?? ""} />
                        <DashboardSelect label="Pickup date" id="pickupDate" value={pickupDate} onValueChange={setPickupDate} options={dayOptions} placeholder="Choose a day" error={errors.pickupDate ?? ""} />
                        <DashboardSelect label="Time" id="timeSlot" value={timeSlot} onValueChange={setTimeSlot} options={timeOptions} placeholder="Choose a time" error={errors.timeSlot ?? ""} />
                        <DashboardField label="Anything we should know? (optional)" name="instructions" isLong
                            value={instructions} onChange={setInstructions} className="md:col-span-2" />
                    </div>
                </StepCard>
            </div>

            {/* sticky top-9: 36 from the top of the screen, like the page's own top padding */}
            <RequestSummary place={place} when={when} lines={summaryLines} sending={sending} isUploading={uploadingIds.length > 0}
                className="xl:sticky xl:top-9 xl:w-80 xl:shrink-0" />

            <RequestSentPopup sent={sent} onClose={handleClosePopup} />
        </form>
    )
}
