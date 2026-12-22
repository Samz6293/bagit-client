"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import DashboardField from "@/components/dashboard/DashboardField";
import DashboardSelect from "@/components/dashboard/DashboardSelect";
import JobStep from "@/components/jobs/JobStep";
import PriceLines from "@/components/jobs/PriceLines";
import PhotoBox from "@/components/shared/PhotoBox";
import { confirmJob, weighJob } from "@/lib/api/jobs";
import { uploadWastePhoto } from "@/lib/api/requests";
import { getCollectedDays } from "@/lib/pickup";
import { toFinalPrice } from "@/lib/price";
import { RequestDetails } from "@/types/request";

// the most one kind can weigh; the server refuses more
const maxKg = 1000;

// a weight as typed: the number, or the message to show under the field
function readWeight(text: string): { kg: number } | { error: string } {
    if (!text.trim()) return { error: "Write the weight in kg." };
    const kg = Number(text);
    if (!Number.isFinite(kg) || kg <= 0) return { error: "Write it as a number, like 4 or 2.5." };
    if (kg > maxKg) return { error: `More than ${maxKg} kg? Check it again.` };
    return { kg };
}

// 2. Weigh the waste and 3. Final price, together: the price under it changes as the weights are typed
// SCHEDULED: weigh it (step 2 is the one to do). COLLECTED: confirm the price (step 3), or weigh again first
// onChanged: the page loads the job again
export default function CollectSteps({ job, onChanged }: { job: RequestDetails, onChanged: () => void }) {
    const [days] = useState(getCollectedDays);
    // the weights as typed, one per kind, starting with what was saved
    const [weights, setWeights] = useState<Record<string, string>>(
        Object.fromEntries(job.items.map((item) => [item.categoryId, item.actualWeight?.toString() ?? ""])),
    );
    // the day it was collected: the saved one, else the pickup day if it's in the list, else today
    const [collectedDate, setCollectedDate] = useState(
        job.collectedDate ?? (days.some((day) => day.value === job.pickupDate) ? job.pickupDate : days[0].value),
    );
    const [photo, setPhoto] = useState({ url: job.proofImage ?? "", fileName: job.proofImage ? "Change Photo" : "" });
    const [uploading, setUploading] = useState(false);
    const [note, setNote] = useState(job.operatorNote ?? "");
    // a field's message shows only after Save Weight, so it doesn't turn red while they're still typing
    const [isChecked, setIsChecked] = useState(false);
    const [saving, setSaving] = useState(false);
    const [confirming, setConfirming] = useState(false);

    const isCollected = job.status === "COLLECTED";
    const readings = job.items.map((item) => ({ item, reading: readWeight(weights[item.categoryId]) }));
    const isAllWeighed = readings.every(({ reading }) => "kg" in reading);
    // weights typed but not saved yet: the price can't be confirmed until they are
    const isChanged = readings.some(({ item, reading }) => !("kg" in reading) || reading.kg !== item.actualWeight);

    const lines = readings.map(({ item, reading }) => ({
        key: item.categoryId, name: item.name, kg: "kg" in reading ? reading.kg : null, pricePerKg: item.pricePerKg,
    }));
    // the price the server will save: to the cent and at least the minimum, once every kind has a weight
    const sum = lines.reduce((sum, line) => sum + (line.kg ?? 0) * line.pricePerKg, 0);
    const total = isAllWeighed ? toFinalPrice(sum) : Math.round(sum * 100) / 100;

    const handleWeight = (categoryId: string, value: string) => {
        setWeights((all) => ({ ...all, [categoryId]: value }));
    };

    const handlePhoto = async (file: File) => {
        setUploading(true);
        const url = await uploadWastePhoto(file);
        setUploading(false);
        if (url) setPhoto({ url, fileName: file.name });
    };

    // the toast's Try Again calls these again
    const handleSave = async () => {
        setIsChecked(true);
        if (!isAllWeighed) {
            // the first wrong weight gets the focus, as on Request Pickup
            const first = readings.find(({ reading }) => !("kg" in reading));
            if (first) document.getElementById(`weight-${first.item.categoryId}`)?.focus();
            return;
        }
        setSaving(true);
        const items = readings.map(({ item, reading }) => ({ categoryId: item.categoryId, actualWeight: "kg" in reading ? reading.kg : 0 }));
        const result = await weighJob(job, { items, collectedDate, proofImage: photo.url, operatorNote: note.trim() }, handleSave);
        setSaving(false);
        if (result !== "failed") onChanged();
    };

    const handleConfirm = async () => {
        setConfirming(true);
        const result = await confirmJob(job, total, handleConfirm);
        setConfirming(false);
        if (result !== "failed") onChanged();
    };

    // under the price: what happens next, or why it can't be confirmed yet
    let priceNote = "Save the weight first, then confirm the price.";
    if (isCollected && isChanged) priceNote = "You changed a weight. Save it first, then confirm the price.";
    if (isCollected && !isChanged) priceNote = "Worked out from the weight and the price when they asked. It can’t be changed by hand.";

    return (
        <>
            <JobStep title="2. Weigh the waste" isActive={!isCollected}>
                {/* weights first, then the day, photo and note; two columns from md */}
                <div className="grid grid-cols-1 gap-x-3 gap-y-2
                    md:grid-cols-2">
                    {readings.map(({ item, reading }) =>
                        <DashboardField key={item.categoryId} label={`${item.name}, in kg (they guessed ${item.estimatedWeight})`} name={`weight-${item.categoryId}`}
                            inputMode="decimal" value={weights[item.categoryId]} onChange={(value) => handleWeight(item.categoryId, value)}
                            error={isChecked && "error" in reading ? reading.error : ""} />
                    )}
                    <DashboardSelect label="Collected on" id="collected-date" value={collectedDate} onValueChange={setCollectedDate} options={days} error="" />
                    <PhotoBox id="proof-photo" label="Photo of the pickup (optional)" fileName={photo.fileName} uploading={uploading} onPick={handlePhoto} />
                    <DashboardField label="Notes (optional)" name="operator-note" value={note} onChange={setNote} />
                </div>
                <Button onClick={handleSave} disabled={saving || uploading} variant={isCollected ? "outline" : "default"} className="self-start">
                    {saving ? "Saving…" : "Save Weight"}
                </Button>
            </JobStep>

            <JobStep title="3. Final price" isActive={isCollected}>
                <PriceLines lines={lines} total={total} />
                <p className="text-base leading-6 text-muted-foreground">{priceNote}</p>
                {isCollected &&
                    <Button onClick={handleConfirm} disabled={confirming || isChanged} className="self-start">
                        {confirming ? "Confirming…" : "Confirm Price"}
                    </Button>
                }
            </JobStep>
        </>
    )
}
