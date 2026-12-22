import type { Metadata } from "next";
import Operators from "@/components/operators/Operators";

export const metadata: Metadata = {
    title: "Operators | Bagit",
};

export default function AdminOperators() {
    return <Operators />
}
