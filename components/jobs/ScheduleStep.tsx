"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import DashboardSelect from "@/components/dashboard/DashboardSelect";
import JobStep from "@/components/jobs/JobStep";
import { scheduleJob } from "@/lib/api/jobs";
import { getScheduleDays, timeSlots } from "@/lib/pickup";
import { RequestDetails } from "@/types/request";

const timeOptions = timeSlots.map((slot) => ({ value: slot, label: slot }));

// 1. Set the pickup date: starts on the day and time the customer asked for, while that day can still be picked
// onChanged: the page loads the job again, so the next step opens
export default function ScheduleStep({ job, onChanged }: { job: RequestDetails, onChanged: () => void }) {
    // today and the 14 days after it, worked out once when the step opens
    const [days] = useState(getScheduleDays);
    const [pickupDate, setPickupDate] = useState(days.some((day) => day.value === job.pickupDate) ? job.pickupDate : null);
    const [timeSlot, setTimeSlot] = useState(job.timeSlot);
    const [error, setError] = useState("");
    const [saving, setSaving] = useState(false);

    // the toast's Try Again calls this again
    const handleSave = async () => {
        if (!pickupDate) {
            setError("Choose a day.");
            return;
        }
        setSaving(true);
        const result = await scheduleJob(job, pickupDate, timeSlot, handleSave);
        setSaving(false);
        if (result !== "failed") onChanged();
    };

    const handleDate = (value: string) => {
        setPickupDate(value);
        setError("");
    };

    return (
        <JobStep title="1. Set the pickup date" isActive>
            <div className="grid grid-cols-1 gap-x-3 gap-y-4
                md:grid-cols-2">
                {/* the customer's day has passed: nothing picked, with a note, until the Operator picks one */}
                <DashboardSelect label="Pickup date" id="pickup-date" value={pickupDate} onValueChange={handleDate} options={days}
                    placeholder="Choose a day" error={error} />
                <DashboardSelect label="Time" id="time-slot" value={timeSlot} onValueChange={setTimeSlot} options={timeOptions} error="" />
            </div>
            <Button onClick={handleSave} disabled={saving} className="self-start">{saving ? "Saving…" : "Save Date"}</Button>
        </JobStep>
    )
}
