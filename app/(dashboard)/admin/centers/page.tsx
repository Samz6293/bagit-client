import type { Metadata } from "next";
import Centers from "@/components/centers/Centers";

export const metadata: Metadata = {
    title: "Recycling Centers | Bagit",
};

export default function AdminCenters() {
    return <Centers />
}
