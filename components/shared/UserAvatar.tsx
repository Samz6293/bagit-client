import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

// circle with the photo, or the first letter of the name while it loads or when there is none: 40, then 44 at xl
// hidden from screen readers, because the name is always written or announced next to it
export default function UserAvatar({ name, image }: { name: string, image?: string | null }) {
    return (
        <Avatar aria-hidden="true" className="size-10
            xl:size-11">
            {image && <AvatarImage src={image} alt="" />}
            <AvatarFallback>{name.charAt(0).toUpperCase()}</AvatarFallback>
        </Avatar>
    )
}
