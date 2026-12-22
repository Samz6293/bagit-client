"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Bell } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import MessageBag from "@/components/shared/MessageBag";
import { getMyNotifications, readAllNotifications, readNotification } from "@/lib/api/notifications";
import { timeAgo } from "@/lib/date";
import { Notification } from "@/types/notification";

// the bell in the dashboard bar: a red dot when something is unread, and the newest notifications when it's opened
// they load when the page opens and again on every open, so new ones show up without a reload
export default function NotificationBell() {
    const router = useRouter();
    // null: not loaded (or the server didn't answer); the bell still opens and says nothing is new
    const [notifications, setNotifications] = useState<Notification[] | null>(null);
    const hasUnread = (notifications ?? []).some((notification) => !notification.isRead);

    useEffect(() => {
        getMyNotifications().then(setNotifications);
    }, []);

    const handleOpenChange = async (open: boolean) => {
        if (open) setNotifications(await getMyNotifications());
    };

    const handleReadAll = async () => {
        // shown as read at once; the server catches up
        setNotifications((list) => list?.map((notification) => ({ ...notification, isRead: true })) ?? null);
        await readAllNotifications();
    };

    const handleOpen = async (notification: Notification) => {
        setNotifications((list) => list?.map((item) => item._id === notification._id ? { ...item, isRead: true } : item) ?? null);
        router.push(notification.link);
        await readNotification(notification._id);
    };

    return (
        <DropdownMenu modal={false} onOpenChange={handleOpenChange}>
            <DropdownMenuTrigger aria-label={hasUnread ? "Notifications, some unread" : "Notifications"} className="relative cursor-pointer
                hover:opacity-70">
                {/* the same size as the theme icon next to it */}
                <Bell size={30} strokeWidth={2.2} absoluteStrokeWidth className="-m-0.5" />
                {hasUnread && <span className="absolute top-0 right-0 size-2.5 bg-destructive border-2 border-hero rounded-full
                    xl:border-background" />}
            </DropdownMenuTrigger>

            {/* w-100, but never wider than the screen minus 20 each side */}
            <DropdownMenuContent align="end" sideOffset={12} className="w-100 max-w-screen-inset bg-background border-line p-4 rounded-card-sm">
                <div className="flex items-center justify-between gap-3 px-1.5 pb-3">
                    <p className="step-title">Notifications</p>
                    {hasUnread &&
                        <button type="button" onClick={handleReadAll} className="shrink-0 text-base font-bold underline cursor-pointer">
                            Mark all as read
                        </button>
                    }
                </div>

                {!notifications || notifications.length === 0 ?
                    <div className="flex flex-col items-center gap-2 pb-4 text-center">
                        <MessageBag isServerDown={false} className="size-32" />
                        <p className="font-heading text-2xl font-bold">Nothing new yet</p>
                        <p className="text-base text-muted-foreground">Updates will show up here.</p>
                    </div>
                    :
                    <div className="flex flex-col gap-1 max-h-100 overflow-y-auto">
                        {notifications.map((notification) =>
                            // unread: tinted, bold, with a dot; read: plain
                            // h-auto: the menu item is one line high by default (h-11.5), and these take two or three
                            <DropdownMenuItem key={notification._id} onClick={() => handleOpen(notification)}
                                className={`flex items-start gap-3 h-auto py-3 px-4 rounded-2xl cursor-pointer
                                    ${notification.isRead ? "pl-8.5" : "bg-card"}`}>
                                {!notification.isRead && <span className="shrink-0 size-2 mt-2 bg-foreground rounded-full" />}
                                <div className="flex flex-col gap-1 min-w-0">
                                    <span className={`text-base leading-6 wrap-anywhere ${notification.isRead ? "font-medium" : "font-bold"}`}>{notification.text}</span>
                                    <span className="text-sm text-muted-foreground">{timeAgo(notification.createdAt)}</span>
                                </div>
                            </DropdownMenuItem>
                        )}
                    </div>
                }
            </DropdownMenuContent>
        </DropdownMenu>
    )
}
