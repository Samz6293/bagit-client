import type { Metadata } from "next";
import LegalBody from "@/components/legal/LegalBody";
import LegalTop from "@/components/legal/LegalTop";
import { privacyBlocks } from "@/lib/legal";

export const metadata: Metadata = {
    title: "Privacy Policy | Bagit",
};

export default function Privacy() {
    return (
        <>
            <LegalTop heading="Privacy Policy" intro="What we know about you, and what we do with it. Last updated 17 December 2026." />
            <LegalBody blocks={privacyBlocks} />
        </>
    )
}
