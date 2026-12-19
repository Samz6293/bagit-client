"use client";
import { Button } from "@/components/ui/button";

// reloads the page, so the server is asked again and the skeleton shows while it answers
export default function TryAgainButton() {
    return (
        <Button onClick={() => window.location.reload()}>Try again</Button>
    )
}
