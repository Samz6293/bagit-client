import type { Metadata } from "next";
import AuthWords from "@/components/auth/AuthWords";
import RegisterForm from "@/components/auth/RegisterForm";

export const metadata: Metadata = {
    title: "Register | Bagit",
};

export default function Register() {
    return (
        <>
            <AuthWords heading="Let’s clear that pile" intro="Make an account, then tell us what to pick up." />
            <RegisterForm />
        </>
    )
}
