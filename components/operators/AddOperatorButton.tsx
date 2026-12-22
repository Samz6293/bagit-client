"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import AddOperatorPopup from "@/components/operators/AddOperatorPopup";

// "Add Operator" on the Admin's overview, with its popup; the page head around it is a server component
export default function AddOperatorButton() {
    const [isOpen, setIsOpen] = useState(false);
    // a new key on every open gives the form a fresh start
    const [formKey, setFormKey] = useState(0);

    const handleOpen = () => {
        setFormKey((key) => key + 1);
        setIsOpen(true);
    };

    return (
        <>
            <Button onClick={handleOpen}>Add Operator</Button>
            <AddOperatorPopup key={formKey} open={isOpen} onOpenChange={setIsOpen} onSaved={() => setIsOpen(false)} />
        </>
    )
}
