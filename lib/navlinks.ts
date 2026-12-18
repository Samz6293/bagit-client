import { Category } from "@/types/category";
import { FooterColumn, NavLink } from "@/types/nav";

// public pages: used by the navbar, the open menu and the footer's Pages column
export const navLinks: NavLink[] = [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Categories", href: "/waste-categories" },
];

// footer columns: a function, because "We take" lists the categories from the database
export const getFooterColumns = (categories: Category[]): FooterColumn[] => [
    { title: "Pages", links: navLinks },
    {
        title: "We take",
        links: categories.map((category) => ({ label: category.name, href: "/waste-categories" })),
    },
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
