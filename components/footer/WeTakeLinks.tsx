import FooterLinks from "@/components/footer/FooterLinks";
import { getActiveCategories } from "@/lib/api/categories";

// the active categories; the column is left out when there are none or the server is down
export default async function WeTakeLinks() {
    const categories = await getActiveCategories();

    if (!categories || categories.length === 0) return null;

    const links = categories.map((category) => ({ label: category.name, href: "/waste-categories" }));

    return <FooterLinks column={{ title: "We take", links }} />;
}
