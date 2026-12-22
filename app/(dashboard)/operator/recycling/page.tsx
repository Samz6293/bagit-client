import type { Metadata } from "next";
import Recycling from "@/components/jobs/Recycling";

export const metadata: Metadata = {
    title: "Recycling | Bagit",
};

export default function RecyclingPage() {
    return <Recycling />
}
