import type { Metadata } from "next";
import ThreePeople from "@/components/about/ThreePeople";
import WhatWeDo from "@/components/about/WhatWeDo";
import WhySortingMatters from "@/components/about/WhySortingMatters";
import Banner from "@/components/shared/Banner";
import FadeIn from "@/components/shared/FadeIn";
import PageTop from "@/components/shared/PageTop";

export const metadata: Metadata = {
    title: "About Us | Bagit",
};

export default function About() {
    return (
        <>
            {/* &nbsp; keeps "with a van" together, so it moves to the next line whole */}
            <PageTop heading="The helpful neighbour with&nbsp;a&nbsp;van" intro="Bagit makes getting rid of waste at home easy, and makes sure it’s dealt with properly." />
            <FadeIn><WhatWeDo /></FadeIn>
            <FadeIn><ThreePeople /></FadeIn>
            <FadeIn><WhySortingMatters /></FadeIn>
            <FadeIn><Banner /></FadeIn>
        </>
    )
}
