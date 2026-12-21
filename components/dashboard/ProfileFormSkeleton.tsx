import { Skeleton } from "@/components/ui/skeleton";
import { Role } from "@/types/user";

// same card and grid as ProfileForm; the customer has one more field, Address
export default function ProfileFormSkeleton({ role }: { role: Role }) {
    const fields = role === "customer" ? [1, 2, 3, 4] : [1, 2, 3];

    return (
        <div className="flex flex-col items-start gap-6 bg-background border-line p-6 rounded-card-sm">
            {/* photo circle + Change Photo */}
            <div className="flex items-center gap-5">
                <Skeleton className="size-24 rounded-full" />
                <Skeleton className="h-14 w-44 rounded-full" />
            </div>

            {/* label, input and message line of each field */}
            <div className="grid grid-cols-1 gap-x-4 w-full
                md:grid-cols-2 xl:grid-cols-3">
                {fields.map((number) =>
                    <div key={number} className="pb-7.5">
                        <Skeleton className="h-5.5 w-32" />
                        <Skeleton className="h-14 mt-2 rounded-xl" />
                    </div>
                )}
            </div>

            <Skeleton className="h-14 w-44 rounded-full" />
        </div>
    )
}
