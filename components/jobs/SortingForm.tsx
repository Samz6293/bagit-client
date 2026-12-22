"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import DashboardSelect from "@/components/dashboard/DashboardSelect";
import { saveSorting } from "@/lib/api/jobs";
import { Center } from "@/types/center";
import { RequestDetails } from "@/types/request";

// one kind's four fields as typed
interface Line {
    recycled: string
    notRecycled: string
    center: string      // a center's name, or "none"
    note: string
}

// a weight as typed, or null while it isn't a number of 0 or more
const toKg = (text: string) => text.trim() !== "" && Number.isFinite(Number(text)) && Number(text) >= 0 ? Number(text) : null;

// compared in grams, the way the server compares, so 0.1 + 0.2 still adds up to 0.3
const toGrams = (kg: number) => Math.round(kg * 1000);

// how a kind's two weights compare with what was weighed; the line under its fields shows it
function checkLine(line: Line, weighed: number) {
    const recycled = toKg(line.recycled);
    const notRecycled = toKg(line.notRecycled);
    if (recycled === null || notRecycled === null) return { isAddingUp: false, isWrong: false, text: `Write both weights. They should add up to ${weighed} kg.` };
    const sum = toGrams(recycled + notRecycled) / 1000;
    if (sum === weighed) return { isAddingUp: true, isWrong: false, text: `${recycled} kg + ${notRecycled} kg = ${sum} kg. That adds up.` };
    return { isAddingUp: false, isWrong: true, text: `${recycled} kg + ${notRecycled} kg = ${sum} kg. It should be ${weighed} kg.` };
}

// the label and input of one small field in a kind's card; no message line, the card's check line says it all
function SmallField({ id, label, value, onChange, inputMode, isWrong = false, className }: { id: string, label: string, value: string, onChange: (value: string) => void, inputMode?: "decimal", isWrong?: boolean, className?: string }) {
    return (
        <div className={className}>
            <label htmlFor={id} className="dashboard-label block font-bold">{label}</label>
            <Input id={id} inputMode={inputMode} value={value} onChange={(e) => onChange(e.target.value)} aria-invalid={isWrong}
                className="h-14 mt-2 px-4.5 text-lg leading-6" />
        </div>
    )
}

// the sorting of one paid job: a card per kind with recycled kg, not recycled kg, a center and a note
// Save keeps it as it is; Mark as Completed is on only when every kind adds up (and says why anything wasn't recycled)
// centers: the active ones, null when they didn't load (only "No center" can be picked then)
// onChanged: the page loads the jobs again
export default function SortingForm({ job, centers, onChanged }: { job: RequestDetails, centers: Center[] | null, onChanged: () => void }) {
    const centerOptions = [{ value: "none", label: "No center" }, ...(centers ?? []).map((center) => ({ value: center.name, label: center.name }))];

    // starts with what was saved; a center that's been turned off since can't be picked again, so it goes back to "No center"
    const startLine = (item: RequestDetails["items"][number]): Line => {
        const savedCenter = item.sorting?.centerName || "none";
        return {
            recycled: item.sorting?.recycledWeight.toString() ?? "",
            notRecycled: item.sorting?.notRecycledWeight.toString() ?? "",
            center: centerOptions.some((option) => option.value === savedCenter) ? savedCenter : "none",
            note: item.sorting?.note ?? "",
        };
    };
    const [lines, setLines] = useState<Record<string, Line>>(Object.fromEntries(job.items.map((item) => [item.categoryId, startLine(item)])));
    const [saving, setSaving] = useState<"save" | "complete" | null>(null);

    const handleChange = (categoryId: string, field: keyof Line, value: string) => {
        setLines((all) => ({ ...all, [categoryId]: { ...all[categoryId], [field]: value } }));
    };

    const checks = job.items.map((item) => {
        const line = lines[item.categoryId];
        const check = checkLine(line, item.actualWeight ?? 0);
        // anything not recycled needs a reason: the customer reads it
        const isNoteMissing = (toKg(line.notRecycled) ?? 0) > 0 && !line.note.trim();
        return { item, line, check, isNoteMissing };
    });
    const isReady = checks.every(({ check, isNoteMissing }) => check.isAddingUp && !isNoteMissing);

    // the toast's Try Again calls this again
    const handleSend = async (isComplete: boolean) => {
        const items = checks.map(({ item, line }) => ({
            categoryId: item.categoryId,
            recycledWeight: toKg(line.recycled) ?? 0,
            notRecycledWeight: toKg(line.notRecycled) ?? 0,
            centerName: line.center === "none" ? "" : line.center,
            note: line.note.trim(),
        }));
        setSaving(isComplete ? "complete" : "save");
        const result = await saveSorting(job, items, isComplete, () => handleSend(isComplete));
        setSaving(null);
        if (result !== "failed") onChanged();
    };

    return (
        <>
            {checks.map(({ item, line, check, isNoteMissing }) =>
                <div key={item.categoryId} className="flex flex-col gap-3.5 bg-card p-5 rounded-2xl">
                    <h3 className="text-xl leading-6.5 font-bold">{item.name}, {item.actualWeight} kg</h3>

                    {/* mobile: one column; md: the two weights and the center, the note across; xl: all four, the center and note wider */}
                    <div className="grid grid-cols-1 gap-x-3 gap-y-3.5
                        md:grid-cols-3 xl:grid-cols-10">
                        <SmallField id={`recycled-${item.categoryId}`} label="Recycled, kg" inputMode="decimal" value={line.recycled}
                            onChange={(value) => handleChange(item.categoryId, "recycled", value)}
                            className="xl:col-span-2" />
                        <SmallField id={`not-recycled-${item.categoryId}`} label="Not recycled, kg" inputMode="decimal" value={line.notRecycled}
                            onChange={(value) => handleChange(item.categoryId, "notRecycled", value)} isWrong={check.isWrong}
                            className="xl:col-span-2" />
                        <DashboardSelect label="Center (optional)" id={`center-${item.categoryId}`} value={line.center}
                            onValueChange={(value) => handleChange(item.categoryId, "center", value)} options={centerOptions}
                            className="xl:col-span-3" />
                        <SmallField id={`note-${item.categoryId}`} label="Notes" value={line.note}
                            onChange={(value) => handleChange(item.categoryId, "note", value)}
                            className="md:col-span-3 xl:col-span-3" />
                    </div>

                    <p className={`card-text font-semibold
                        ${check.isWrong ? "text-destructive" : "text-muted-foreground"}`}>
                        {check.text}
                        {check.isAddingUp && isNoteMissing && " Say in the notes why some wasn’t recycled."}
                    </p>
                </div>
            )}

            <div className="flex flex-wrap gap-3">
                <Button onClick={() => handleSend(true)} disabled={!isReady || saving !== null}>
                    {saving === "complete" ? "Saving…" : "Mark as Completed"}
                </Button>
                <Button variant="outline" onClick={() => handleSend(false)} disabled={saving !== null}>
                    {saving === "save" ? "Saving…" : "Save"}
                </Button>
            </div>
        </>
    )
}
