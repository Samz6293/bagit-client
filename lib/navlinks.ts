import { getAreaRole } from "@/lib/roles";
import { FooterColumn, NavLink } from "@/types/nav";

// public pages: used by the navbar, the open menu and the footer's Pages column
export const navLinks: NavLink[] = [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Categories", href: "/waste-categories" },
];

// footer columns; "We take" is in WeTakeLinks.tsx, because it comes from the database
export const pagesColumn: FooterColumn = { title: "Pages", links: navLinks };

// the columns after "We take"
export const contactColumns: FooterColumn[] = [
    {
        title: "Follow",
        links: [
            { label: "Facebook", href: "https://facebook.com" },
            { label: "Instagram", href: "https://instagram.com" },
            { label: "X", href: "https://x.com" },
            { label: "YouTube", href: "https://youtube.com" },
        ],
    },
    {
        title: "Contact",
        links: [
            { label: "hello@bagit.example", href: "mailto:hello@bagit.example" },
            { label: "+00 000 000 000", href: "tel:+00000000000" },
        ],
    },
];

// bottom row of the footer
export const legalLinks: NavLink[] = [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms and Conditions", href: "/terms" },
];

// sidebar links of each dashboard; Overview stays first
export const dashboardLinks = {
    customer: [
        { label: "Overview", href: "/dashboard" },
        { label: "Request Pickup", href: "/dashboard/request-pickup" },
        { label: "My Requests", href: "/dashboard/requests" },
        { label: "Payments", href: "/dashboard/payments" },
        { label: "Profile", href: "/dashboard/profile" },
    ],
    operator: [
        { label: "Overview", href: "/operator/dashboard" },
        { label: "My Jobs", href: "/operator/requests" },
        { label: "Recycling", href: "/operator/recycling" },
        { label: "Profile", href: "/operator/profile" },
    ],
    admin: [
        { label: "Overview", href: "/admin/dashboard" },
        { label: "Requests", href: "/admin/requests" },
        { label: "Categories", href: "/admin/categories" },
        { label: "Operators", href: "/admin/operators" },
        { label: "Areas", href: "/admin/areas" },
        { label: "Recycling Centers", href: "/admin/centers" },
        { label: "Profile", href: "/admin/profile" },
    ],
};

// the sidebar link of the open page; /dashboard/requests/123 still belongs to My Requests
// findLast searches from the end, because every customer page also starts with Overview's "/dashboard"
export function getActiveLink(pathname: string) {
    return dashboardLinks[getAreaRole(pathname)].findLast((link) => pathname.startsWith(link.href));
}
