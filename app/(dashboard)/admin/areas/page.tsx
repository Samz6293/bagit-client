import type { Metadata } from "next";
import Areas from "@/components/areas/Areas";

export const metadata: Metadata = {
    title: "Areas | Bagit",
};

export default function AdminAreas() {
    return <Areas />
}
