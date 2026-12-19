import type { Metadata } from "next";
import LegalBody from "@/components/legal/LegalBody";
import LegalTop from "@/components/legal/LegalTop";
import { termsBlocks } from "@/lib/legal";

export const metadata: Metadata = {
    title: "Terms and Conditions | Bagit",
};

export default function Terms() {
    return (
        <>
            <LegalTop heading="Terms and Conditions" intro="The simple rules for using Bagit. Last updated 17 December 2026." />
            <LegalBody blocks={termsBlocks} />
        </>
    )
}
