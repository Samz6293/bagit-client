export const dashboardPaths = {
    customer: "/dashboard",
    operator: "/operator/dashboard",
    admin: "/admin/dashboard",
};

export const profilePaths = {
    customer: "/dashboard/profile",
    operator: "/operator/profile",
    admin: "/admin/profile",
};

// where each role's private pages live
export const areaPaths = {
    customer: "/dashboard",
    operator: "/operator",
    admin: "/admin",
};

// where to go after login: the page they first asked for (/login?next=/dashboard/payments), or their own dashboard
// next only counts inside their own area, so a link can't send anyone to another website
export function getPathAfterLogin(role: keyof typeof areaPaths, search: string) {
    const next = new URLSearchParams(search).get("next");
    return next?.startsWith(areaPaths[role]) ? next : dashboardPaths[role];
}
