import { Avatar, AvatarFallback } from "@/components/ui/avatar";

// circle with the first letter of the name: 40, then 44 at xl
// hidden from screen readers, because the name is always written or announced next to it
export default function UserAvatar({ name }: { name: string }) {
    return (
        <Avatar aria-hidden="true" className="size-10
            xl:size-11">
            <AvatarFallback>{name.charAt(0).toUpperCase()}</AvatarFallback>
        </Avatar>
    )
}
