import { headers } from "next/headers";
import RequestForm from "@/components/requests/RequestForm";
import CategoryMessage from "@/components/shared/CategoryMessage";
import { getActiveAreas } from "@/lib/api/areas";
import { getActiveCategories } from "@/lib/api/categories";
import { auth } from "@/lib/auth";

// loads what the form needs on the server, then shows it, or a message when it can't be filled in
export default async function RequestPickup() {
    // Promise.all asks for all three at once and waits for the last, instead of one after another
    const [categories, areas, session] = await Promise.all([
        getActiveCategories(),
        getActiveAreas(),
        auth.api.getSession({ headers: await headers(), query: { disableRefresh: true } }),
    ]);

    if (!categories || !areas) {
        return <CategoryMessage isServerDown={true} heading="We can’t take requests right now"
            text="Our server isn’t answering. It’s nothing you did. Please try again in a few minutes." />;
    }
    if (categories.length === 0) {
        return <CategoryMessage isServerDown={false} heading="Nothing to bag just yet"
            text="We’re not taking any waste types right now. New ones will show up here as soon as they’re added." />;
    }
    if (areas.length === 0) {
        return <CategoryMessage isServerDown={false} heading="We’re not collecting yet"
            text="No areas are open for pickups right now. Please check again soon." />;
    }

    return <RequestForm categories={categories} areas={areas} defaultAddress={session?.user.address ?? ""} />
}
