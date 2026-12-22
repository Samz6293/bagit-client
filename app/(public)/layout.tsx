import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/footer/Footer";
import AskBagit from "@/components/chat/AskBagit";

// pages with the navbar and footer: home, about, services, waste-categories, privacy, terms
export default function PublicLayout({ children }: LayoutProps<"/">) {
    return (
        <>
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
            <AskBagit />
        </>
    )
}
