import Navbar from "@/components/navbar/Navbar";

// pages with the navbar and footer: home, about, services, waste-categories, privacy, terms
export default function PublicLayout({ children }: LayoutProps<"/">) {
    return (
        <>
            <Navbar />
            <main className="flex-1">{children}</main>
        </>
    )
}
