import Banner from "@/components/shared/Banner";
import { getActiveCategories } from "@/lib/api/categories";

// no services to pick from, no "Request Waste Pickup" banner
export default async function ServicesBanner() {
    const categories = await getActiveCategories();

    if (!categories || categories.length === 0) return null;

    return <Banner />;
}
